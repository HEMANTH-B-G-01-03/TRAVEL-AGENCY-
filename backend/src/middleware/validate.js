const mongoose = require('mongoose');
const ApiError = require('../utils/apiError');

const body = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });
  if (error) {
    return next(new ApiError(400, 'Validation failed', error.details.map((d) => d.message.replace(/"/g, ''))));
  }
  req.body = value;
  return next();
};

const validateId = (req, res, next, id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) return next(ApiError.badRequest('Invalid id'));
  return next();
};

module.exports = { body, validateId };
