const ApiError = require('../utils/apiError');
const logger = require('../config/logger');
const env = require('../config/env');

const normalize = (err) => {
  if (err instanceof ApiError) return err;
  if (err.name === 'ValidationError' && err.errors) {
    return new ApiError(400, 'Validation failed', Object.values(err.errors).map((e) => e.message));
  }
  if (err.name === 'CastError') return new ApiError(400, `Invalid ${err.path}: ${err.value}`);
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'value';
    return new ApiError(409, `${field} already exists`);
  }
  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return new ApiError(401, 'Invalid or expired token');
  }
  if (err.type === 'entity.parse.failed') return new ApiError(400, 'Malformed JSON body');
  return new ApiError(500, 'Internal server error', null, false);
};

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  const apiError = normalize(err);
  if (!apiError.isOperational) logger.error(err.stack || err.message);

  const body = { success: false, message: apiError.message };
  if (apiError.errors) body.errors = apiError.errors;
  if (env.isDev && !apiError.isOperational) body.stack = err.stack;

  res.status(apiError.statusCode).json(body);
};

module.exports = errorHandler;
