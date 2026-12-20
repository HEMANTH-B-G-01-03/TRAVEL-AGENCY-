const Joi = require('joi');

const base = {
  name: Joi.string().trim().required(),
  age: Joi.number().min(0).max(120).required(),
  gender: Joi.string().valid('male', 'female', 'other').required(),
  phone: Joi.string().trim().optional(),
  email: Joi.string().trim().email().optional(),
};

const create = Joi.object(base);
const update = Joi.object(base)
  .fork(Object.keys(base), (schema) => schema.optional())
  .min(1);

module.exports = { create, update };
