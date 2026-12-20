const Joi = require('joi');

const base = {
  registrationNumber: Joi.string().trim().required(),
  model: Joi.string().trim().required(),
  capacity: Joi.number().min(1).max(80).required(),
  type: Joi.string().valid('AC', 'NonAC', 'Sleeper', 'Luxury').required(),
  status: Joi.string().valid('active', 'maintenance', 'retired').optional(),
  manufactureYear: Joi.number().min(1990).max(2100).optional(),
};

const create = Joi.object(base);
const update = Joi.object(base)
  .fork(Object.keys(base), (schema) => schema.optional())
  .min(1);

module.exports = { create, update };
