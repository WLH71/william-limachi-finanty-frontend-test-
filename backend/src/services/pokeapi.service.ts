import axios from 'axios';
import { logger } from '../config/logger';

const POKEAPI_BASE_URL = process.env.POKEAPI_BASE_URL || 'https://pokeapi.co/api/v2';

export interface PokemonApiResponse {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  sprites: {
    other: {
      'official-artwork': {
        front_default: string;
      };
    };
  };
  types: Array<{
    type: {
      name: string;
    };
  }>;
  stats: Array<{
    base_stat: number;
    stat: {
      name: string;
    };
  }>;
  abilities: Array<{
    ability: {
      name: string;
    };
  }>;
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Array<{
    name: string;
    url: string;
  }>;
}

class PokeApiService {
  /**
   * Obtiene un Pokémon por ID o nombre desde la PokéAPI
   */
  async getPokemonByIdOrName(idOrName: string | number): Promise<PokemonApiResponse> {
    // Validar entrada
    if (!idOrName || (typeof idOrName === 'string' && idOrName.trim() === '')) {
      throw new Error('ID o nombre de Pokémon inválido');
    }

    try {
      logger.debug(`Consultando PokéAPI para: ${idOrName}`);
      const response = await axios.get<PokemonApiResponse>(
        `${POKEAPI_BASE_URL}/pokemon/${idOrName}`,
        {
          timeout: 10000, // Timeout de 10 segundos
        }
      );
      logger.info(`Pokémon obtenido exitosamente: ${idOrName}`);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 404) {
          logger.warn(`Pokémon no encontrado: ${idOrName}`);
          throw new Error(`Pokémon con ID/name "${idOrName}" no encontrado`);
        }
        if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
          logger.error(`Timeout al consultar PokéAPI para: ${idOrName}`);
          throw new Error('Timeout al consultar la API externa. Intente nuevamente.');
        }
        if (error.response && error.response.status >= 500) {
          logger.error(`Error del servidor de PokéAPI: ${error.response.status}`);
          throw new Error('Error en el servidor de PokéAPI. Intente más tarde.');
        }
      }
      logger.error(`Error al obtener Pokémon ${idOrName}`, {
        message: error instanceof Error ? error.message : 'Error desconocido',
        stack: error instanceof Error ? error.stack : undefined,
      });
      throw new Error(`Error al obtener Pokémon: ${error instanceof Error ? error.message : 'Error desconocido'}`);
    }
  }

  /**
   * Obtiene una lista de Pokémon con paginación
   */
  async getPokemonList(limit: number = 20, offset: number = 0): Promise<PokemonListResponse> {
    // Validar parámetros
    if (limit < 1 || limit > 100) {
      throw new Error('El límite debe estar entre 1 y 100');
    }
    if (offset < 0) {
      throw new Error('El offset debe ser mayor o igual a 0');
    }

    try {
      logger.debug(`Consultando lista de Pokémon (limit: ${limit}, offset: ${offset})`);
      const response = await axios.get<PokemonListResponse>(
        `${POKEAPI_BASE_URL}/pokemon?limit=${limit}&offset=${offset}`,
        {
          timeout: 10000, // Timeout de 10 segundos
        }
      );
      logger.info(`Lista de Pokémon obtenida: ${response.data.results.length} resultados`);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
          logger.error('Timeout al consultar lista de Pokémon');
          throw new Error('Timeout al consultar la API externa. Intente nuevamente.');
        }
        if (error.response && error.response.status >= 500) {
          logger.error(`Error del servidor de PokéAPI: ${error.response.status}`);
          throw new Error('Error en el servidor de PokéAPI. Intente más tarde.');
        }
      }
      logger.error('Error al obtener lista de Pokémon', {
        message: error instanceof Error ? error.message : 'Error desconocido',
        stack: error instanceof Error ? error.stack : undefined,
      });
      throw new Error(`Error al obtener lista de Pokémon: ${error instanceof Error ? error.message : 'Error desconocido'}`);
    }
  }

  /**
   * Transforma la respuesta de la API a un formato más simple
   */
  transformPokemonData(pokemon: PokemonApiResponse) {
    // Validar que los datos requeridos existan
    if (!pokemon.id || !pokemon.name) {
      throw new Error('Datos de Pokémon incompletos desde la API');
    }

    return {
      pokeapi_id: pokemon.id,
      name: pokemon.name.toLowerCase().trim(), // Normalizar nombre
      height: pokemon.height || undefined,
      weight: pokemon.weight || undefined,
      base_experience: pokemon.base_experience || undefined,
      image_url: pokemon.sprites?.other?.['official-artwork']?.front_default || undefined,
      types: (pokemon.types || []).map((t) => t.type?.name).filter(Boolean) as string[],
      stats: (pokemon.stats || []).reduce((acc, stat) => {
        if (stat.stat?.name && typeof stat.base_stat === 'number') {
          acc[stat.stat.name] = stat.base_stat;
        }
        return acc;
      }, {} as Record<string, number>),
      abilities: (pokemon.abilities || []).map((a) => a.ability?.name).filter(Boolean) as string[],
    };
  }
}

export const pokeApiService = new PokeApiService();
