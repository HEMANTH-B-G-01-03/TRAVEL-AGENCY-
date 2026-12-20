const service = require('../services/busService');
const asyncHandler = require('../middleware/asyncHandler');
const { success } = require('../utils/apiResponse');

exports.list = asyncHandler(async (req, res) => {
  const { items, meta } = await service.list(req.query, req.user);
  return success(res, items, 'Buses fetched', 200, meta);
});

exports.getById = asyncHandler(async (req, res) => {
  const doc = await service.getById(req.params.id, req.user);
  return success(res, doc, 'Bus fetched');
});

exports.create = asyncHandler(async (req, res) => {
  const doc = await service.create(req.body, req.user);
  return success(res, doc, 'Bus created', 201);
});

exports.update = asyncHandler(async (req, res) => {
  const doc = await service.update(req.params.id, req.body);
  return success(res, doc, 'Bus updated');
});

exports.remove = asyncHandler(async (req, res) => {
  await service.remove(req.params.id);
  return success(res, null, 'Bus deleted');
});
