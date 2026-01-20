import Fastify from 'fastify';
import cors from '@fastify/cors';
import dotenv from 'dotenv';
import { pokemonRoutes } from './routes/pokemon.routes';
import { pokemonController } from './controllers/pokemon.controller';
import { errorHandler } from './plugins/errorHandler';
import { logger } from './config/logger';
import { pool } from './config/database';

// Cargar variables de entorno
dotenv.config();

const PORT = parseInt(process.env.PORT || '3000', 10);

// Registrar plugins
async function buildServer() {
  // Crear una nueva instancia de Fastify para cada llamada (importante para tests)
  const fastify = Fastify({
    logger: false,
  });

  // CORS
  await fastify.register(cors, {
    origin: true, // Permite todos los orígenes (en producción configurar específicos)
  });

  // Manejo de errores personalizado
  fastify.setErrorHandler(errorHandler);

  // Logging de requests
  fastify.addHook('onRequest', async (request) => {
    logger.info(`${request.method} ${request.url}`, {
      ip: request.ip,
      userAgent: request.headers['user-agent'],
    });
  });

  // Health check
  fastify.get('/health', async () => {
    return { status: 'ok', message: 'Backend funcionando correctamente' };
  });

  // Endpoint de búsqueda global (GET /api/search?q=...)
  fastify.get<{ Querystring: { q?: string; limit?: string; offset?: string } }>(
    '/api/search',
    {
      schema: {
        querystring: {
          type: 'object',
          required: ['q'],
          properties: {
            q: { type: 'string', minLength: 1 },
            limit: { type: 'string', pattern: '^[0-9]+$' },
            offset: { type: 'string', pattern: '^[0-9]+$' },
          },
        },
      },
    },
    async (request, reply) => {
      return pokemonController.search(request, reply);
    }
  );

  // Documentación de API (endpoint interactivo)
  fastify.get('/api', async () => {
    return {
      message: 'Pokémon API - Documentación de Endpoints',
      baseUrl: 'http://localhost:3000',
      documentation: 'Ver documentación completa en: /docs/api o backend/README.md',
      endpoints: {
        health: {
          method: 'GET',
          path: '/health',
          description: 'Verifica que el servidor esté funcionando',
          example: 'GET /health',
          response: {
            status: 'ok',
            message: 'Backend funcionando correctamente',
          },
        },
        items: {
          list: {
            method: 'GET',
            path: '/api/items',
            description: 'Lista todos los registros guardados con paginación',
            queryParams: {
              limit: 'number (opcional, default: 20, min: 1, max: 100)',
              offset: 'number (opcional, default: 0, min: 0)',
            },
            example: 'GET /api/items?limit=10&offset=0',
            response: {
              success: true,
              data: 'Array de Pokémon',
              pagination: {
                total: 'number',
                limit: 'number',
                offset: 'number',
                hasMore: 'boolean',
                totalPages: 'number',
                currentPage: 'number',
              },
            },
          },
          getById: {
            method: 'GET',
            path: '/api/items/:id',
            description: 'Obtiene un registro por ID',
            params: {
              id: 'number (requerido)',
            },
            example: 'GET /api/items/1',
            response: {
              success: true,
              data: 'Objeto Pokémon completo',
            },
          },
          create: {
            method: 'POST',
            path: '/api/items',
            description: 'Guarda un nuevo registro desde PokéAPI',
            body: {
              name: 'string (opcional, requiere al menos name o pokeapi_id)',
              pokeapi_id: 'number (opcional, requiere al menos name o pokeapi_id)',
            },
            note: 'Se requiere al menos uno de los dos campos. Si ambos están presentes, deben referirse al mismo Pokémon.',
            examples: [
              { name: 'pikachu' },
              { pokeapi_id: 25 },
              { name: 'charizard', pokeapi_id: 6 },
            ],
            response: {
              success: true,
              message: 'Pokémon guardado exitosamente',
              data: 'Objeto Pokémon creado',
            },
          },
          update: {
            method: 'PUT',
            path: '/api/items/:id',
            description: 'Actualiza un registro existente',
            params: {
              id: 'number (requerido)',
            },
            body: {
              name: 'string (opcional)',
              height: 'number (opcional)',
              weight: 'number (opcional)',
              base_experience: 'number (opcional)',
              image_url: 'string (opcional)',
              types: 'array<string> (opcional)',
              stats: 'object (opcional)',
              abilities: 'array<string> (opcional)',
            },
            example: 'PUT /api/items/1',
            exampleBody: { name: 'nuevo-nombre', height: 10 },
            response: {
              success: true,
              message: 'Pokémon actualizado exitosamente',
              data: 'Objeto Pokémon actualizado',
            },
          },
          delete: {
            method: 'DELETE',
            path: '/api/items/:id',
            description: 'Elimina un registro',
            params: {
              id: 'number (requerido)',
            },
            example: 'DELETE /api/items/1',
            response: {
              success: true,
              message: 'Pokémon eliminado exitosamente',
            },
          },
        },
        search: {
          method: 'GET',
          path: '/api/search',
          description: 'Busca registros por nombre (case-insensitive)',
          queryParams: {
            q: 'string (requerido, min: 2 caracteres)',
            limit: 'number (opcional, default: 20, min: 1, max: 100)',
            offset: 'number (opcional, default: 0, min: 0)',
          },
          example: 'GET /api/search?q=pika&limit=10&offset=0',
          response: {
            success: true,
            data: 'Array de Pokémon que coinciden con la búsqueda',
            pagination: {
              total: 'number',
              limit: 'number',
              offset: 'number',
              hasMore: 'boolean',
              totalPages: 'number',
              currentPage: 'number',
            },
          },
        },
      },
      errorResponses: {
        '400': 'Error de validación o parámetros inválidos',
        '404': 'Recurso no encontrado',
        '409': 'Conflicto (ej: Pokémon ya existe)',
        '500': 'Error interno del servidor',
      },
    };
  });

  // Rutas de items (prefijo: /api/items)
  await fastify.register(pokemonRoutes, { prefix: '/api/items' });

  return fastify;
}

// Iniciar servidor
async function start() {
  try {
    // Verificar conexión a la base de datos
    try {
      await pool.query('SELECT 1');
      logger.info('Conexión a PostgreSQL establecida');
    } catch (dbError) {
      logger.error('Error al conectar con PostgreSQL', dbError);
      throw dbError;
    }

    const server = await buildServer();
    await server.listen({ port: PORT, host: '0.0.0.0' });
    console.log(`Servidor Fastify corriendo en http://localhost:${PORT}`);
    console.log(`Entorno: ${process.env.NODE_ENV || 'development'}`);
  } catch (err) {
    logger.error('Error al iniciar servidor', err);
    process.exit(1);
  }
}

// Solo ejecutar start() si el archivo se ejecuta directamente (no cuando se importa)
// Esto previene que el servidor se inicie automáticamente cuando se importa para tests
if (require.main === module && process.env.NODE_ENV !== 'test') {
  start();
}

// Exportar para tests
export { buildServer };
export default buildServer;
