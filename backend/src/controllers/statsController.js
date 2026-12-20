const statsService = require('../services/statsService');
const asyncHandler = require('../middleware/asyncHandler');
const { success } = require('../utils/apiResponse');

exports.dashboard = asyncHandler(async (req, res) => {
  const stats = await statsService.getDashboardStats();
  return success(res, stats, 'Dashboard stats fetched');
});
