const service = require('../services/scheduleService');
const asyncHandler = require('../middleware/asyncHandler');
const { success } = require('../utils/apiResponse');

exports.list = asyncHandler(async (req, res) => {
  const { items, meta } = await service.list(req.query, req.user);
  return success(res, items, 'Schedules fetched', 200, meta);
});

exports.getById = asyncHandler(async (req, res) => {
  const doc = await service.getById(req.params.id, req.user);
  return success(res, doc, 'Schedule fetched');
});

exports.create = asyncHandler(async (req, res) => {
  const doc = await service.create(req.body, req.user);
  return success(res, doc, 'Schedule created', 201);
});

exports.update = asyncHandler(async (req, res) => {
  const doc = await service.update(req.params.id, req.body);
  return success(res, doc, 'Schedule updated');
});

exports.remove = asyncHandler(async (req, res) => {
  await service.remove(req.params.id);
  return success(res, null, 'Schedule deleted');
});

exports.search = asyncHandler(async (req, res) => {
  const trips = await service.searchTrips(req.query);
  return success(res, trips, 'Trips found');
});

exports.seats = asyncHandler(async (req, res) => {
  const seatMap = await service.getSeatMap(req.params.id);
  return success(res, seatMap, 'Seat map fetched');
});
