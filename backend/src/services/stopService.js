const Stop = require('../models/Stop');
const ApiError = require('../utils/apiError');
const { getPagination, buildMeta } = require('../utils/pagination');
const { buildFilter } = require('../utils/queryBuilder');

const SEARCH_FIELDS = ['name', 'city', 'landmark'];
const FILTER_FIELDS = ['city'];
const POPULATE = [];

const list = async (query = {}, user = null) => {
  const { page, limit, skip, sort } = getPagination(query);
  const filter = buildFilter(query, { searchFields: SEARCH_FIELDS, filterFields: FILTER_FIELDS });

  const [items, total] = await Promise.all([
    Stop.find(filter).populate(POPULATE).sort(sort).skip(skip).limit(limit),
    Stop.countDocuments(filter),
  ]);
  return { items, meta: buildMeta(total, page, limit) };
};

const getById = async (id, user = null) => {
  const doc = await Stop.findById(id).populate(POPULATE);
  if (!doc) throw ApiError.notFound('Stop not found');

  return doc;
};

const create = async (data) => {
  const doc = await Stop.create(data);
  return getById(doc._id);
};

const update = async (id, data) => {
  const doc = await Stop
    .findByIdAndUpdate(id, data, { new: true, runValidators: true })
    .populate(POPULATE);
  if (!doc) throw ApiError.notFound('Stop not found');
  return doc;
};

const remove = async (id) => {
  const doc = await Stop.findByIdAndDelete(id);
  if (!doc) throw ApiError.notFound('Stop not found');
  return doc;
};

module.exports = { list, getById, create, update, remove };
