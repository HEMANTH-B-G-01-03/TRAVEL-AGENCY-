const asyncHandler = require('./asyncHandler');
const ApiError = require('../utils/apiError');
const { verifyToken } = require('../utils/jwt');
const User = require('../models/User');

const protect = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) throw ApiError.unauthorized('Authentication token missing');

  const decoded = verifyToken(token);
  const user = await User.findById(decoded.id);
  if (!user || !user.isActive) throw ApiError.unauthorized('User no longer exists or is disabled');

  req.user = user;
  next();
});

module.exports = { protect };
