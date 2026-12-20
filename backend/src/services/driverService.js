const Driver = require('../models/Driver');
const ApiError = require('../utils/apiError');
const { getPagination, buildMeta } = require('../utils/pagination');
const { buildFilter } = require('../utils/queryBuilder');

const SEARCH_FIELDS = ['name', 'licenseNumber', 'phone'];
const FILTER_FIELDS = ['status'];
const POPULATE = [{'path': 'assignedBus'}];

const list = async (query = {}, user = null) => {
  const { page, limit, skip, sort } = getPagination(query);
  const filter = buildFilter(query, { searchFields: SEARCH_FIELDS, filterFields: FILTER_FIELDS });

  const [items, total] = await Promise.all([
    Driver.find(filter).populate(POPULATE).sort(sort).skip(skip).limit(limit),
    Driver.countDocuments(filter),
  ]);
  return { items, meta: buildMeta(total, page, limit) };
};

const getById = async (id, user = null) => {
  const doc = await Driver.findById(id).populate(POPULATE);
  if (!doc) throw ApiError.notFound('Driver not found');

  return doc;
};

const create = async (data) => {
  const doc = await Driver.create(data);
  return getById(doc._id);
};

const update = async (id, data) => {
  const doc = await Driver
    .findByIdAndUpdate(id, data, { new: true, runValidators: true })
    .populate(POPULATE);
  if (!doc) throw ApiError.notFound('Driver not found');
  return doc;
};

const remove = async (id) => {
  const doc = await Driver.findByIdAndDelete(id);
  if (!doc) throw ApiError.notFound('Driver not found');
  return doc;
};

module.exports = { list, getById, create, update, remove };
