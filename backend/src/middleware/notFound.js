const ApiError = require('../utils/apiError');

module.exports = (req, res, next) => next(ApiError.notFound(`Route ${req.method} ${req.originalUrl} not found`));
