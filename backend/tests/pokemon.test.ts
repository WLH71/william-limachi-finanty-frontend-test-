import { buildServer } from '../src/index';
import { pool } from '../src/config/database';
import { FastifyInstance } from 'fastify';

describe('Pokemon API', () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    app = await buildServer();
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
    await pool.end();
  });

  // Limpiar base de datos antes de cada test (usando stored functions)
  beforeEach(async () => {
    await pool.query('DELETE FROM pokemon_stats');
    await pool.query('DELETE FROM pokemon_abilities');
    await pool.query('DELETE FROM pokemon_types');
    await pool.query('DELETE FROM pokemon');
  });

  describe('GET /health', () => {
    it('debería retornar status ok', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/health',
      });

      expect(response.statusCode).toBe(200);
      const body = JSON.parse(response.body);
      expect(body.status).toBe('ok');
    });
  });

  describe('GET /api/items', () => {
    it('debería retornar una lista vacía cuando no hay registros', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/items',
      });

      expect(response.statusCode).toBe(200);
      const body = JSON.parse(response.body);
      expect(body.success).toBe(true);
      expect(body.data).toEqual([]);
      expect(body.pagination.total).toBe(0);
    });
  });

  describe('POST /api/items', () => {
    it('debería crear un nuevo registro desde la API', async () => {
      const response = await app.inject({
        method: 'POST',
        url: '/api/items',
        payload: {
          name: 'pikachu',
        },
      });

      expect(response.statusCode).toBe(201);
      const body = JSON.parse(response.body);
      expect(body.success).toBe(true);
      expect(body.data.name).toBe('pikachu');
      expect(body.data.pokeapi_id).toBeDefined();
    }, 10000);

    it('debería retornar error si no se proporciona name o pokeapi_id', async () => {
      const response = await app.inject({
        method: 'POST',
        url: '/api/items',
        payload: {},
      });

      expect(response.statusCode).toBe(400);
      const body = JSON.parse(response.body);
      expect(body.success).toBe(false);
    });
  });

  describe('GET /api/items/:id', () => {
    it('debería retornar 404 si el registro no existe', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/items/999',
      });

      expect(response.statusCode).toBe(404);
      const body = JSON.parse(response.body);
      expect(body.success).toBe(false);
    });
  });

  describe('GET /api/search', () => {
    it('debería retornar error si no se proporciona el parámetro q', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/search',
      });

      expect(response.statusCode).toBe(400);
      const body = JSON.parse(response.body);
      expect(body.success).toBe(false);
    });

    it('debería buscar registros por nombre', async () => {
      // Primero crear un registro
      await app.inject({
        method: 'POST',
        url: '/api/items',
        payload: { name: 'pikachu' },
      });

      const response = await app.inject({
        method: 'GET',
        url: '/api/search?q=pika',
      });

      expect(response.statusCode).toBe(200);
      const body = JSON.parse(response.body);
      expect(body.success).toBe(true);
      expect(Array.isArray(body.data)).toBe(true);
    }, 10000);
  });

  describe('PUT /api/items/:id', () => {
    it('debería actualizar un Pokémon existente', async () => {
      // Primero crear un Pokémon
      const createResponse = await app.inject({
        method: 'POST',
        url: '/api/items',
        payload: { name: 'pikachu' },
      });

      expect(createResponse.statusCode).toBe(201);
      const createdBody = JSON.parse(createResponse.body);
      const pokemonId = createdBody.data.id;

      // Actualizar el Pokémon
      const updateResponse = await app.inject({
        method: 'PUT',
        url: `/api/items/${pokemonId}`,
        payload: {
          name: 'pikachu-actualizado',
          height: 5,
          weight: 70,
        },
      });

      expect(updateResponse.statusCode).toBe(200);
      const updateBody = JSON.parse(updateResponse.body);
      expect(updateBody.success).toBe(true);
      expect(updateBody.data.name).toBe('pikachu-actualizado');
      expect(updateBody.data.height).toBe(5);
      expect(updateBody.data.weight).toBe(70);
    }, 10000);

    it('debería retornar 404 si el Pokémon no existe', async () => {
      const response = await app.inject({
        method: 'PUT',
        url: '/api/items/999',
        payload: {
          name: 'test',
        },
      });

      expect(response.statusCode).toBe(404);
      const body = JSON.parse(response.body);
      expect(body.success).toBe(false);
    });

    it('debería retornar 400 si el body está vacío', async () => {
      // Primero crear un Pokémon
      const createResponse = await app.inject({
        method: 'POST',
        url: '/api/items',
        payload: { name: 'pikachu' },
      });

      const createdBody = JSON.parse(createResponse.body);
      const pokemonId = createdBody.data.id;

      const response = await app.inject({
        method: 'PUT',
        url: `/api/items/${pokemonId}`,
        payload: {},
      });

      expect(response.statusCode).toBe(400);
      const body = JSON.parse(response.body);
      expect(body.success).toBe(false);
    }, 10000);
  });

  describe('DELETE /api/items/:id', () => {
    it('debería eliminar un Pokémon existente', async () => {
      // Primero crear un Pokémon
      const createResponse = await app.inject({
        method: 'POST',
        url: '/api/items',
        payload: { name: 'pikachu' },
      });

      expect(createResponse.statusCode).toBe(201);
      const createdBody = JSON.parse(createResponse.body);
      const pokemonId = createdBody.data.id;

      // Eliminar el Pokémon
      const deleteResponse = await app.inject({
        method: 'DELETE',
        url: `/api/items/${pokemonId}`,
      });

      expect(deleteResponse.statusCode).toBe(200);
      const deleteBody = JSON.parse(deleteResponse.body);
      expect(deleteBody.success).toBe(true);
      expect(deleteBody.message).toContain('eliminado');

      // Verificar que ya no existe
      const getResponse = await app.inject({
        method: 'GET',
        url: `/api/items/${pokemonId}`,
      });

      expect(getResponse.statusCode).toBe(404);
    }, 10000);

    it('debería retornar 404 si el Pokémon no existe', async () => {
      const response = await app.inject({
        method: 'DELETE',
        url: '/api/items/999',
      });

      expect(response.statusCode).toBe(404);
      const body = JSON.parse(response.body);
      expect(body.success).toBe(false);
    });
  });
});
