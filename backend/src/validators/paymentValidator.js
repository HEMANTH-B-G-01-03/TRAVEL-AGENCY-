const Joi = require('joi');

const base = {
  booking: Joi.string().hex().length(24).required(),
  amount: Joi.number().min(0).required(),
  method: Joi.string().valid('card', 'upi', 'cash', 'netbanking').required(),
  status: Joi.string().valid('pending', 'paid', 'failed', 'refunded').optional(),
};

const create = Joi.object(base);
const update = Joi.object(base)
  .fork(Object.keys(base), (schema) => schema.optional())
  .min(1);

module.exports = { create, update };
