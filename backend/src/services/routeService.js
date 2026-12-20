const Route = require('../models/Route');
const ApiError = require('../utils/apiError');
const { getPagination, buildMeta } = require('../utils/pagination');
const { buildFilter } = require('../utils/queryBuilder');

const SEARCH_FIELDS = ['name', 'source', 'destination'];
const FILTER_FIELDS = ['source', 'destination'];
const POPULATE = [{'path': 'stops'}];

const list = async (query = {}, user = null) => {
  const { page, limit, skip, sort } = getPagination(query);
  const filter = buildFilter(query, { searchFields: SEARCH_FIELDS, filterFields: FILTER_FIELDS });

  const [items, total] = await Promise.all([
    Route.find(filter).populate(POPULATE).sort(sort).skip(skip).limit(limit),
    Route.countDocuments(filter),
  ]);
  return { items, meta: buildMeta(total, page, limit) };
};

const getById = async (id, user = null) => {
  const doc = await Route.findById(id).populate(POPULATE);
  if (!doc) throw ApiError.notFound('Route not found');

  return doc;
};

const create = async (data) => {
  const doc = await Route.create(data);
  return getById(doc._id);
};

const update = async (id, data) => {
  const doc = await Route
    .findByIdAndUpdate(id, data, { new: true, runValidators: true })
    .populate(POPULATE);
  if (!doc) throw ApiError.notFound('Route not found');
  return doc;
};

const remove = async (id) => {
  const doc = await Route.findByIdAndDelete(id);
  if (!doc) throw ApiError.notFound('Route not found');
  return doc;
};

module.exports = { list, getById, create, update, remove };
