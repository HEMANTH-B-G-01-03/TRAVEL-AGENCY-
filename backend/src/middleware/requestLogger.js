const morgan = require('morgan');
const logger = require('../config/logger');
const env = require('../config/env');

module.exports = morgan(env.isDev ? 'dev' : 'combined', {
  stream: logger.stream,
  skip: () => env.isTest,
});
