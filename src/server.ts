import app from './app';
import { env, logger } from './config';
import { connectDatabase } from './database';

const startServer = async () => {
  await connectDatabase();

  app.listen(env.port, () => {
    logger.info(`🚀 Server running on port ${env.port}`);
  });
};

startServer();
