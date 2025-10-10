import config from '../config/config';

const { version } = require('../../package.json');

const swaggerDef = {
  openapi: '3.0.0',
  info: {
    title: 'User Management Service API',
    version,
    license: {
      name: 'MIT',
      url: 'https://github.com/gyanprakash26/node-express-postgres-starter.git/blob/master/LICENSE',
    },
  },
  servers: [
    {
      url: `http://localhost:${config.port}/v1`,
    },
  ],
};

export default swaggerDef;
