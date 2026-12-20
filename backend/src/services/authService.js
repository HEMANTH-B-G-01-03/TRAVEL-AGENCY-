const User = require('../models/User');
const ApiError = require('../utils/apiError');
const { signToken } = require('../utils/jwt');
const { ROLES } = require('../config/constants');

const register = async ({ name, email, password, phone }) => {
  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) throw ApiError.conflict('An account with this email already exists');
  const user = await User.create({ name, email, password, phone, role: ROLES.USER });
  return { user, token: signToken(user) };
};

const login = async ({ email, password }) => {
  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user || !(await user.matchPassword(password))) throw ApiError.unauthorized('Invalid email or password');
  if (!user.isActive) throw ApiError.forbidden('This account has been disabled');
  return { user, token: signToken(user) };
};

module.exports = { register, login };
