import winston from 'winston';

const { combine, timestamp, printf, errors, json } = winston.format;
const isProduction = process.env.NODE_ENV === 'production';

/**
 * Custom log format for development
 */
const devFormat = printf(({ level, message, timestamp, stack }) => {
  return `[${timestamp}] ${level.toUpperCase()}: ${stack || message}`;
});

/**
 * Winston Logger instance
 */
export const logger = winston.createLogger({
  level: isProduction ? 'info' : 'debug',
  format: combine(
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    errors({ stack: true }),
    isProduction ? json() : devFormat,
  ),
  transports: [new winston.transports.Console()],
  exitOnError: false,
});
