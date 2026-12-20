const service = require('../services/passengerService');
const asyncHandler = require('../middleware/asyncHandler');
const { success } = require('../utils/apiResponse');

exports.list = asyncHandler(async (req, res) => {
  const { items, meta } = await service.list(req.query, req.user);
  return success(res, items, 'Passengers fetched', 200, meta);
});

exports.getById = asyncHandler(async (req, res) => {
  const doc = await service.getById(req.params.id, req.user);
  return success(res, doc, 'Passenger fetched');
});

exports.create = asyncHandler(async (req, res) => {
  const doc = await service.create(req.body, req.user);
  return success(res, doc, 'Passenger created', 201);
});

exports.update = asyncHandler(async (req, res) => {
  const doc = await service.update(req.params.id, req.body);
  return success(res, doc, 'Passenger updated');
});

exports.remove = asyncHandler(async (req, res) => {
  await service.remove(req.params.id);
  return success(res, null, 'Passenger deleted');
});
