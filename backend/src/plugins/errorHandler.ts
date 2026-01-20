import { FastifyError, FastifyRequest, FastifyReply } from 'fastify';
import { logger } from '../config/logger';

export interface CustomError extends FastifyError {
  statusCode?: number;
}

export const errorHandler = (
  error: FastifyError,
  request: FastifyRequest,
  reply: FastifyReply
) => {
  // Manejar errores de validación de Fastify
  if (error.validation) {
    const statusCode = 400;
    const validationErrors = error.validation.map((err) => ({
      field: err.instancePath || err.params?.missingProperty || 'unknown',
      message: err.message || 'Campo inválido',
    }));

    logger.warn(`Error de validación: ${JSON.stringify(validationErrors)}`, {
      url: request.url,
      method: request.method,
    });

    return reply.status(statusCode).send({
      success: false,
      error: {
        message: 'Error de validación',
        validation: validationErrors,
      },
    });
  }

  // Manejar errores personalizados
  const customError = error as CustomError;
  const statusCode = customError.statusCode || error.statusCode || 500;
  const message = error.message || 'Error interno del servidor';

  // Logging de errores
  if (statusCode >= 500) {
    logger.error(`Error ${statusCode}: ${message}`, {
      url: request.url,
      method: request.method,
      stack: error.stack,
    });
  } else {
    logger.warn(`Error ${statusCode}: ${message}`, {
      url: request.url,
      method: request.method,
    });
  }

  // Construir respuesta de error
  const errorResponse: { success: false; error: { message: string; stack?: string } } = {
    success: false,
    error: {
      message,
    },
  };

  // Solo incluir stack trace para errores del servidor (5xx) y solo en desarrollo
  // Nunca mostrar stack trace para errores del cliente (4xx) por seguridad y claridad
  if (statusCode >= 500 && process.env.NODE_ENV === 'development') {
    errorResponse.error.stack = error.stack;
  }

  reply.status(statusCode).send(errorResponse);
};
