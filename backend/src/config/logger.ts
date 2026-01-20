import winston from 'winston';

// Configuración de logging
export const logger = winston.createLogger({
  level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.errors({ stack: true }),
    winston.format.splat(),
    winston.format.json()
  ),
  defaultMeta: { service: 'pokemon-api' },
  transports: [
    // Console output
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.printf(({ timestamp, level, message, ...meta }) => {
          const safeStringify = (obj: any): string => {
            try {
              return JSON.stringify(obj, (key, value) => {
                if (key === 'request' || key === 'response' || key === 'config' || key === 'agent') {
                  return '[Circular]';
                }
                return value;
              }, 2);
            } catch (e) {
              return String(obj);
            }
          };
          return `${timestamp} [${level}]: ${message} ${
            Object.keys(meta).length ? safeStringify(meta) : ''
          }`;
        })
      ),
    }),
  ],
});

// En producción, también se pueden agregar archivos de log
if (process.env.NODE_ENV === 'production') {
  logger.add(
    new winston.transports.File({
      filename: 'logs/error.log',
      level: 'error',
    })
  );
  logger.add(
    new winston.transports.File({
      filename: 'logs/combined.log',
    })
  );
}

export default logger;
