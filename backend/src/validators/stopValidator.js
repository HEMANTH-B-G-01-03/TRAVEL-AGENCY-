const Joi = require('joi');

const base = {
  name: Joi.string().trim().required(),
  city: Joi.string().trim().required(),
  latitude: Joi.number().min(-90).max(90).optional(),
  longitude: Joi.number().min(-180).max(180).optional(),
  landmark: Joi.string().trim().optional(),
};

const create = Joi.object(base);
const update = Joi.object(base)
  .fork(Object.keys(base), (schema) => schema.optional())
  .min(1);

module.exports = { create, update };
