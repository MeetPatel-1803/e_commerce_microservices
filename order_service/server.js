require('dotenv').config();

const app = require('./src/app');
const sequelize = require('./src/config/database');
const logger = require('./src/utils/logger');
const PORT = process.env.PORT || 3003;

async function bootstrap() {
  try {
    await sequelize.authenticate();

    logger.info('Database connected');

    app.listen(PORT, () => {
      logger.info(`Order Service running on ${PORT}`);
    });
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

const shutdown = async () => {
  logger.info('Graceful shutdown started');
  await sequelize.close();
  process.exit(0);
};

process.on('SIGINT', shutdown);

process.on('SIGTERM', shutdown);

bootstrap();
