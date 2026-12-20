const Passenger = require('../models/Passenger');
const ApiError = require('../utils/apiError');
const { getPagination, buildMeta } = require('../utils/pagination');
const { buildFilter } = require('../utils/queryBuilder');

const SEARCH_FIELDS = ['name', 'phone', 'email'];
const FILTER_FIELDS = ['gender'];
const POPULATE = [];

const list = async (query = {}, user = null) => {
  const { page, limit, skip, sort } = getPagination(query);
  const filter = buildFilter(query, { searchFields: SEARCH_FIELDS, filterFields: FILTER_FIELDS });

  const [items, total] = await Promise.all([
    Passenger.find(filter).populate(POPULATE).sort(sort).skip(skip).limit(limit),
    Passenger.countDocuments(filter),
  ]);
  return { items, meta: buildMeta(total, page, limit) };
};

const getById = async (id, user = null) => {
  const doc = await Passenger.findById(id).populate(POPULATE);
  if (!doc) throw ApiError.notFound('Passenger not found');

  return doc;
};

const create = async (data) => {
  const doc = await Passenger.create(data);
  return getById(doc._id);
};

const update = async (id, data) => {
  const doc = await Passenger
    .findByIdAndUpdate(id, data, { new: true, runValidators: true })
    .populate(POPULATE);
  if (!doc) throw ApiError.notFound('Passenger not found');
  return doc;
};

const remove = async (id) => {
  const doc = await Passenger.findByIdAndDelete(id);
  if (!doc) throw ApiError.notFound('Passenger not found');
  return doc;
};

module.exports = { list, getById, create, update, remove };
