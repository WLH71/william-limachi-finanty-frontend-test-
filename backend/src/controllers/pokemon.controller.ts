import { FastifyRequest, FastifyReply } from 'fastify';
import { pokemonModel } from '../models/pokemon.model';
import { pokeApiService } from '../services/pokeapi.service';
import { CustomError } from '../plugins/errorHandler';

interface PokemonParams {
  id: string;
}

interface PokemonQuery {
  limit?: string;
  offset?: string;
  q?: string;
}

interface CreatePokemonBody {
  pokeapi_id?: number;
  name?: string;
}

export class PokemonController {
  /**
   * GET /api/pokemon
   * Lista todos los Pokémon guardados con paginación
   */
  async getAll(
    request: FastifyRequest<{ Querystring: PokemonQuery }>,
    reply: FastifyReply
  ) {
    try {
      // Validar y normalizar parámetros de paginación
      const limit = Math.min(Math.max(parseInt(request.query.limit || '20', 10), 1), 100); // Entre 1 y 100
      const offset = Math.max(parseInt(request.query.offset || '0', 10), 0); // Mínimo 0

      const pokemon = await pokemonModel.findAll(limit, offset);
      const total = await pokemonModel.count();

      return reply.send({
        success: true,
        data: pokemon,
        pagination: {
          total,
          limit,
          offset,
          hasMore: offset + limit < total,
          totalPages: Math.ceil(total / limit),
          currentPage: Math.floor(offset / limit) + 1,
        },
      });
    } catch (error) {
      // Los errores se propagan al errorHandler de Fastify
      throw error;
    }
  }

  /**
   * GET /api/pokemon/:id
   * Obtiene un Pokémon por ID
   */
  async getById(
    request: FastifyRequest<{ Params: PokemonParams }>,
    reply: FastifyReply
  ) {
    try {
      const id = parseInt(request.params.id, 10);
      if (isNaN(id) || id < 1) {
        const error: CustomError = new Error('ID inválido') as CustomError;
        error.statusCode = 400;
        throw error;
      }

      const pokemon = await pokemonModel.findById(id);
      if (!pokemon) {
        const error: CustomError = new Error('Pokémon no encontrado') as CustomError;
        error.statusCode = 404;
        throw error;
      }

      return reply.send({
        success: true,
        data: pokemon,
      });
    } catch (error) {
      // Los errores se propagan al errorHandler de Fastify
      throw error;
    }
  }

  /**
   * POST /api/pokemon
   * Guarda un nuevo Pokémon desde la PokéAPI
   */
  async create(
    request: FastifyRequest<{ Body: CreatePokemonBody }>,
    reply: FastifyReply
  ) {
    const { pokeapi_id, name } = request.body;

    // Validación mejorada
    if (!pokeapi_id && !name) {
      const error: CustomError = new Error('Se requiere pokeapi_id o name') as CustomError;
      error.statusCode = 400;
      throw error;
    }

    if (pokeapi_id && (typeof pokeapi_id !== 'number' || pokeapi_id < 1)) {
      const error: CustomError = new Error('pokeapi_id debe ser un número positivo') as CustomError;
      error.statusCode = 400;
      throw error;
    }

    if (name && (typeof name !== 'string' || name.trim().length === 0)) {
      const error: CustomError = new Error('name debe ser una cadena de texto no vacía') as CustomError;
      error.statusCode = 400;
      throw error;
    }

    // Si ambos campos están presentes, validar que se refieren al mismo Pokémon
    if (pokeapi_id && name) {
      try {
        const pokemonByName = await pokeApiService.getPokemonByIdOrName(name);
        if (pokemonByName.id !== pokeapi_id) {
          const error: CustomError = new Error(
            `El nombre "${name}" corresponde al ID ${pokemonByName.id}, no al ${pokeapi_id} proporcionado`
          ) as CustomError;
          error.statusCode = 400;
          throw error;
        }
      } catch (error: any) {
        if (error.statusCode === 400) {
          throw error;
        }
        if (error.message?.includes('no encontrado')) {
          const notFoundError: CustomError = new Error(
            `Pokémon con nombre "${name}" no existe en PokéAPI`
          ) as CustomError;
          notFoundError.statusCode = 404;
          throw notFoundError;
        }
        throw error;
      }
    }

    // Determinar el ID final del Pokémon
    let finalPokeapiId = pokeapi_id;
    if (!finalPokeapiId && name) {
      try {
        const apiPokemon = await pokeApiService.getPokemonByIdOrName(name);
        finalPokeapiId = apiPokemon.id;
      } catch (error: any) {
        if (error.message?.includes('no encontrado')) {
          const notFoundError: CustomError = new Error(
            `Pokémon con nombre "${name}" no existe en PokéAPI`
          ) as CustomError;
          notFoundError.statusCode = 404;
          throw notFoundError;
        }
        throw error;
      }
    }

    // Verificar si ya existe en la BD
    const existing = await pokemonModel.findByPokeapiId(finalPokeapiId!);
    if (existing) {
      const error: CustomError = new Error(
        'Este Pokémon ya está guardado en la base de datos'
      ) as CustomError;
      error.statusCode = 409;
      throw error;
    }

    // Obtener datos completos de la API usando el ID final
    let apiPokemon;
    try {
      apiPokemon = await pokeApiService.getPokemonByIdOrName(finalPokeapiId!);
    } catch (error: any) {
      if (error.message?.includes('no encontrado')) {
        const notFoundError: CustomError = new Error(
          `Pokémon con ID "${finalPokeapiId}" no existe en PokéAPI`
        ) as CustomError;
        notFoundError.statusCode = 404;
        throw notFoundError;
      }
      throw error;
    }
    const transformedData = pokeApiService.transformPokemonData(apiPokemon);

    // Guardar en BD
    const pokemon = await pokemonModel.create(transformedData);

    return reply.status(201).send({
      success: true,
      message: 'Pokémon guardado exitosamente',
      data: pokemon,
    });
  }

  /**
   * PUT /api/pokemon/:id
   * Actualiza un Pokémon
   */
  async update(
    request: FastifyRequest<{ Params: PokemonParams; Body: any }>,
    reply: FastifyReply
  ) {
    const id = parseInt(request.params.id, 10);
    if (isNaN(id) || id < 1) {
      const error: CustomError = new Error('ID inválido') as CustomError;
      error.statusCode = 400;
      throw error;
    }

    // Validar que el body no esté vacío
    if (!request.body || Object.keys(request.body).length === 0) {
      const error: CustomError = new Error('Se requiere al menos un campo para actualizar') as CustomError;
      error.statusCode = 400;
      throw error;
    }

    // Validar tipos de datos si se proporcionan
    const body = request.body as Record<string, any>;
    if (body.name !== undefined && (typeof body.name !== 'string' || body.name.trim().length === 0)) {
      const error: CustomError = new Error('name debe ser una cadena de texto no vacía') as CustomError;
      error.statusCode = 400;
      throw error;
    }
    if (body.height !== undefined && (typeof body.height !== 'number' || body.height < 0)) {
      const error: CustomError = new Error('height debe ser un número positivo') as CustomError;
      error.statusCode = 400;
      throw error;
    }
    if (body.weight !== undefined && (typeof body.weight !== 'number' || body.weight < 0)) {
      const error: CustomError = new Error('weight debe ser un número positivo') as CustomError;
      error.statusCode = 400;
      throw error;
    }
    if (body.base_experience !== undefined && (typeof body.base_experience !== 'number' || body.base_experience < 0)) {
      const error: CustomError = new Error('base_experience debe ser un número positivo') as CustomError;
      error.statusCode = 400;
      throw error;
    }

    const pokemon = await pokemonModel.update(id, request.body);
    if (!pokemon) {
      const error: CustomError = new Error('Pokémon no encontrado') as CustomError;
      error.statusCode = 404;
      throw error;
    }

    return reply.send({
      success: true,
      message: 'Pokémon actualizado exitosamente',
      data: pokemon,
    });
  }

  /**
   * DELETE /api/pokemon/:id
   * Elimina un Pokémon
   */
  async delete(
    request: FastifyRequest<{ Params: PokemonParams }>,
    reply: FastifyReply
  ) {
    const id = parseInt(request.params.id, 10);
    if (isNaN(id) || id < 1) {
      const error: CustomError = new Error('ID inválido') as CustomError;
      error.statusCode = 400;
      throw error;
    }

    const deleted = await pokemonModel.delete(id);
    if (!deleted) {
      const error: CustomError = new Error('Pokémon no encontrado') as CustomError;
      error.statusCode = 404;
      throw error;
    }

    return reply.send({
      success: true,
      message: 'Pokémon eliminado exitosamente',
    });
  }

  /**
   * GET /api/pokemon/search?q=...
   * Busca Pokémon por nombre
   */
  async search(
    request: FastifyRequest<{ Querystring: PokemonQuery }>,
    reply: FastifyReply
  ) {
    try {
      const searchTerm = request.query.q;
      if (!searchTerm || searchTerm.trim() === '') {
        const error: CustomError = new Error('Parámetro de búsqueda "q" requerido') as CustomError;
        error.statusCode = 400;
        throw error;
      }

      // Validar longitud mínima de búsqueda
      if (searchTerm.trim().length < 2) {
        const error: CustomError = new Error('El término de búsqueda debe tener al menos 2 caracteres') as CustomError;
        error.statusCode = 400;
        throw error;
      }

      // Validar y normalizar parámetros de paginación
      const limit = Math.min(Math.max(parseInt(request.query.limit || '20', 10), 1), 100); // Entre 1 y 100
      const offset = Math.max(parseInt(request.query.offset || '0', 10), 0); // Mínimo 0

      const pokemon = await pokemonModel.searchByName(searchTerm.trim(), limit, offset);
      const total = await pokemonModel.countBySearch(searchTerm.trim());

      return reply.send({
        success: true,
        data: pokemon,
        pagination: {
          total,
          limit,
          offset,
          hasMore: offset + limit < total,
          totalPages: Math.ceil(total / limit),
          currentPage: Math.floor(offset / limit) + 1,
        },
      });
    } catch (error) {
      // Los errores se propagan al errorHandler de Fastify
      throw error;
    }
  }
}

export const pokemonController = new PokemonController();
