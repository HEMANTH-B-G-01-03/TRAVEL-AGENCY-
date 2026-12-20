const ApiError = require('../utils/apiError');

const authorize = (...roles) => (req, res, next) => {
  if (!req.user) return next(ApiError.unauthorized());
  if (!roles.includes(req.user.role)) {
    return next(ApiError.forbidden(`Role '${req.user.role}' is not allowed to perform this action`));
  }
  return next();
};

module.exports = { authorize };
