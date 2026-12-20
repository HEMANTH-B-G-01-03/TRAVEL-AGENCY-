const rateLimit = require('express-rate-limit');
const env = require('../config/env');

const build = (windowMs, max, message) =>
  rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    skip: () => env.isTest,
    message: { success: false, message },
  });

const apiLimiter = build(15 * 60 * 1000, 300, 'Too many requests, please try again later');
const authLimiter = build(15 * 60 * 1000, 30, 'Too many login attempts, please try again later');

module.exports = { apiLimiter, authLimiter };
