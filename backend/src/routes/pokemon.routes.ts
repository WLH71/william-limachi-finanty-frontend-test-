import { FastifyInstance, FastifyPluginOptions, FastifyRequest, FastifyReply } from 'fastify';
import { pokemonController } from '../controllers/pokemon.controller';

// Interfaces para tipado de rutas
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

// Esquemas de validación JSON Schema para Fastify
const createPokemonSchema = {
  body: {
    type: 'object',
    properties: {
      pokeapi_id: { type: 'number' },
      name: { type: 'string' },
    },
    anyOf: [{ required: ['pokeapi_id'] }, { required: ['name'] }],
  },
};

const updatePokemonSchema = {
  body: {
    type: 'object',
    properties: {
      name: { type: 'string' },
      height: { type: 'number' },
      weight: { type: 'number' },
      base_experience: { type: 'number' },
      image_url: { type: 'string' },
      types: { type: 'array', items: { type: 'string' } },
      stats: { type: 'object' },
      abilities: { type: 'array', items: { type: 'string' } },
    },
  },
};

const getPokemonQuerySchema = {
  querystring: {
    type: 'object',
    properties: {
      limit: { type: 'string', pattern: '^[0-9]+$' },
      offset: { type: 'string', pattern: '^[0-9]+$' },
    },
  },
};

const searchPokemonQuerySchema = {
  querystring: {
    type: 'object',
    required: ['q'],
    properties: {
      q: { type: 'string', minLength: 1 },
      limit: { type: 'string', pattern: '^[0-9]+$' },
      offset: { type: 'string', pattern: '^[0-9]+$' },
    },
  },
};

const pokemonParamsSchema = {
  params: {
    type: 'object',
    required: ['id'],
    properties: {
      id: { type: 'string', pattern: '^[0-9]+$' },
    },
  },
};

export async function pokemonRoutes(
  fastify: FastifyInstance,
  options: FastifyPluginOptions
) {
  // Endpoint completo: GET /api/items
  // Ruta relativa: '/' (el prefijo '/api/items' se define en index.ts)
  fastify.get<{ Querystring: PokemonQuery }>(
    '/',
    { schema: getPokemonQuerySchema },
    async (request: FastifyRequest<{ Querystring: PokemonQuery }>, reply: FastifyReply) => {
      return pokemonController.getAll(request, reply);
    }
  );

  // Endpoint completo: GET /api/items/:id
  // Ruta relativa: '/:id'
  fastify.get<{ Params: PokemonParams }>(
    '/:id',
    { schema: pokemonParamsSchema },
    async (request: FastifyRequest<{ Params: PokemonParams }>, reply: FastifyReply) => {
      return pokemonController.getById(request, reply);
    }
  );

  // Endpoint completo: POST /api/items
  // Ruta relativa: '/'
  fastify.post<{ Body: CreatePokemonBody }>(
    '/',
    { schema: createPokemonSchema },
    async (request: FastifyRequest<{ Body: CreatePokemonBody }>, reply: FastifyReply) => {
      return pokemonController.create(request, reply);
    }
  );

  // Endpoint completo: PUT /api/items/:id
  // Ruta relativa: '/:id'
  fastify.put<{ Params: PokemonParams; Body: any }>(
    '/:id',
    { schema: { ...pokemonParamsSchema, ...updatePokemonSchema } },
    async (request: FastifyRequest<{ Params: PokemonParams; Body: any }>, reply: FastifyReply) => {
      return pokemonController.update(request, reply);
    }
  );

  // Endpoint completo: DELETE /api/items/:id
  // Ruta relativa: '/:id'
  fastify.delete<{ Params: PokemonParams }>(
    '/:id',
    { schema: pokemonParamsSchema },
    async (request: FastifyRequest<{ Params: PokemonParams }>, reply: FastifyReply) => {
      return pokemonController.delete(request, reply);
    }
  );
}
