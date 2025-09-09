import { Sequelize } from 'sequelize';
import config from './config';
import logger from './logger';

const sequelize = new Sequelize(
  config.postgres.database,
  config.postgres.username,
  config.postgres.password,
  {
    host: config.postgres.host,
    port: config.postgres.port,
    dialect: config.postgres.dialect,
    logging: config.postgres.logging,
  }
);

const connectDB = async (): Promise<void> => {
  try {
    await sequelize.authenticate();
    logger.info('Connected to PostgreSQL database');
    
    // Sync all models with database
    await sequelize.sync({ alter: true });
    logger.info('Database synchronized');
  } catch (error) {
    logger.error('Unable to connect to the database:', error);
    process.exit(1);
  }
};

// Export for Sequelize CLI
const dbConfig = {
  development: {
    username: config.postgres.username,
    password: config.postgres.password,
    database: config.postgres.database,
    host: config.postgres.host,
    port: config.postgres.port,
    dialect: config.postgres.dialect,
    logging: config.postgres.logging,
  },
  test: {
    username: config.postgres.username,
    password: config.postgres.password,
    database: config.postgres.database,
    host: config.postgres.host,
    port: config.postgres.port,
    dialect: config.postgres.dialect,
    logging: false,
  },
  production: {
    username: config.postgres.username,
    password: config.postgres.password,
    database: config.postgres.database,
    host: config.postgres.host,
    port: config.postgres.port,
    dialect: config.postgres.dialect,
    logging: false,
  },
};

export { sequelize, connectDB };
export default dbConfig; 