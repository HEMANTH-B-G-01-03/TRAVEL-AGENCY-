const Joi = require('joi');

const base = {
  name: Joi.string().trim().required(),
  source: Joi.string().trim().required(),
  destination: Joi.string().trim().required(),
  distanceKm: Joi.number().min(1).required(),
  durationMinutes: Joi.number().min(1).required(),
  baseFare: Joi.number().min(0).required(),
  stops: Joi.array().items(Joi.string().hex().length(24)).optional(),
};

const create = Joi.object(base);
const update = Joi.object(base)
  .fork(Object.keys(base), (schema) => schema.optional())
  .min(1);

module.exports = { create, update };
