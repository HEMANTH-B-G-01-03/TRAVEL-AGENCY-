const Joi = require('joi');

const base = {
  route: Joi.string().hex().length(24).required(),
  bus: Joi.string().hex().length(24).required(),
  driver: Joi.string().hex().length(24).required(),
  departureTime: Joi.date().required(),
  arrivalTime: Joi.date().required(),
  fare: Joi.number().min(0).required(),
  status: Joi.string().valid('scheduled', 'running', 'completed', 'cancelled').optional(),
};

const create = Joi.object(base);
const update = Joi.object(base)
  .fork(Object.keys(base), (schema) => schema.optional())
  .min(1);

module.exports = { create, update };
