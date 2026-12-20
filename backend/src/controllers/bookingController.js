const service = require('../services/bookingService');
const asyncHandler = require('../middleware/asyncHandler');
const { success } = require('../utils/apiResponse');

exports.list = asyncHandler(async (req, res) => {
  const { items, meta } = await service.list(req.query, req.user);
  return success(res, items, 'Bookings fetched', 200, meta);
});

exports.getById = asyncHandler(async (req, res) => {
  const doc = await service.getById(req.params.id, req.user);
  return success(res, doc, 'Booking fetched');
});

exports.create = asyncHandler(async (req, res) => {
  const doc = await service.create(req.body, req.user);
  return success(res, doc, 'Booking created', 201);
});

exports.update = asyncHandler(async (req, res) => {
  const doc = await service.update(req.params.id, req.body);
  return success(res, doc, 'Booking updated');
});

exports.remove = asyncHandler(async (req, res) => {
  await service.remove(req.params.id);
  return success(res, null, 'Booking deleted');
});

exports.mine = asyncHandler(async (req, res) => {
  const { items, meta } = await service.listMine(req.query, req.user);
  return success(res, items, 'Your bookings fetched', 200, meta);
});

exports.cancel = asyncHandler(async (req, res) => {
  const doc = await service.cancel(req.params.id, req.user);
  return success(res, doc, 'Booking cancelled');
});
