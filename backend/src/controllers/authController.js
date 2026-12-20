const authService = require('../services/authService');
const asyncHandler = require('../middleware/asyncHandler');
const { success } = require('../utils/apiResponse');

exports.register = asyncHandler(async (req, res) => {
  const result = await authService.register(req.body);
  return success(res, result, 'Account created', 201);
});

exports.login = asyncHandler(async (req, res) => {
  const result = await authService.login(req.body);
  return success(res, result, 'Logged in');
});

exports.me = asyncHandler(async (req, res) => success(res, req.user, 'Profile fetched'));
