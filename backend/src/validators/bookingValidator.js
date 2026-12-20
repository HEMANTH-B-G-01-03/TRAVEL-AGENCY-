const Joi = require('joi');

const base = {
  schedule: Joi.string().hex().length(24).required(),
  passenger: Joi.string().hex().length(24).required(),
  seatNumbers: Joi.array().items(Joi.number().integer().min(1)).min(1).required(),
  status: Joi.string().valid('pending', 'confirmed', 'cancelled').optional(),
};

const create = Joi.object(base);
const update = Joi.object(base)
  .fork(Object.keys(base), (schema) => schema.optional())
  .min(1);

module.exports = { create, update };
