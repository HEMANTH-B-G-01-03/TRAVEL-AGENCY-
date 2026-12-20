const Joi = require('joi');

const base = {
  bus: Joi.string().hex().length(24).required(),
  description: Joi.string().trim().required(),
  cost: Joi.number().min(0).optional(),
  serviceDate: Joi.date().required(),
  nextServiceDate: Joi.date().optional(),
  status: Joi.string().valid('scheduled', 'in_progress', 'done').optional(),
};

const create = Joi.object(base);
const update = Joi.object(base)
  .fork(Object.keys(base), (schema) => schema.optional())
  .min(1);

module.exports = { create, update };
