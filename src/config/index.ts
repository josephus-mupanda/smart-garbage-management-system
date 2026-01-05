import { env } from './env';
import { logger } from './logger';
import swaggerDocument from './swagger.json';

export const config = {
  env,
  logger,
  swaggerDocument,
};

export { env, logger, swaggerDocument };
