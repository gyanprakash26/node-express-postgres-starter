const { Sequelize } = require('sequelize');
const config = require('./config');
const logger = require('./logger');

const sequelize = new Sequelize(
  config.sequelize.database,
  config.sequelize.username,
  config.sequelize.password,
  {
    host: config.sequelize.host,
    port: config.sequelize.port,
    dialect: config.sequelize.dialect,
    logging: config.sequelize.logging,
    pool: config.sequelize.pool,
  }
);

const connectDB = async () => {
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
module.exports = {
  development: {
    username: config.sequelize.username,
    password: config.sequelize.password,
    database: config.sequelize.database,
    host: config.sequelize.host,
    port: config.sequelize.port,
    dialect: config.sequelize.dialect,
    logging: config.sequelize.logging,
    pool: config.sequelize.pool,
  },
  test: {
    username: config.sequelize.username,
    password: config.sequelize.password,
    database: config.sequelize.database,
    host: config.sequelize.host,
    port: config.sequelize.port,
    dialect: config.sequelize.dialect,
    logging: false,
    pool: config.sequelize.pool,
  },
  production: {
    username: config.sequelize.username,
    password: config.sequelize.password,
    database: config.sequelize.database,
    host: config.sequelize.host,
    port: config.sequelize.port,
    dialect: config.sequelize.dialect,
    logging: false,
    pool: config.sequelize.pool,
  },
  sequelize,
  connectDB,
}; 