const Joi = require('joi');

const base = {
  name: Joi.string().trim().required(),
  licenseNumber: Joi.string().trim().required(),
  phone: Joi.string().trim().required(),
  email: Joi.string().trim().email().optional(),
  experienceYears: Joi.number().min(0).max(60).optional(),
  status: Joi.string().valid('available', 'on_trip', 'off_duty').optional(),
  assignedBus: Joi.string().hex().length(24).optional(),
};

const create = Joi.object(base);
const update = Joi.object(base)
  .fork(Object.keys(base), (schema) => schema.optional())
  .min(1);

module.exports = { create, update };
