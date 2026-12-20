const Feedback = require('../models/Feedback');
const ApiError = require('../utils/apiError');
const { getPagination, buildMeta } = require('../utils/pagination');
const { buildFilter } = require('../utils/queryBuilder');

const SEARCH_FIELDS = ['comment'];
const FILTER_FIELDS = ['rating', 'schedule'];
const POPULATE = [{'path': 'schedule', 'populate': [{'path': 'route'}]}, {'path': 'passenger'}];

const list = async (query = {}, user = null) => {
  const { page, limit, skip, sort } = getPagination(query);
  const filter = buildFilter(query, { searchFields: SEARCH_FIELDS, filterFields: FILTER_FIELDS });

  const [items, total] = await Promise.all([
    Feedback.find(filter).populate(POPULATE).sort(sort).skip(skip).limit(limit),
    Feedback.countDocuments(filter),
  ]);
  return { items, meta: buildMeta(total, page, limit) };
};

const getById = async (id, user = null) => {
  const doc = await Feedback.findById(id).populate(POPULATE);
  if (!doc) throw ApiError.notFound('Feedback not found');

  return doc;
};

const create = async (data) => {
  const doc = await Feedback.create(data);
  return getById(doc._id);
};

const update = async (id, data) => {
  const doc = await Feedback
    .findByIdAndUpdate(id, data, { new: true, runValidators: true })
    .populate(POPULATE);
  if (!doc) throw ApiError.notFound('Feedback not found');
  return doc;
};

const remove = async (id) => {
  const doc = await Feedback.findByIdAndDelete(id);
  if (!doc) throw ApiError.notFound('Feedback not found');
  return doc;
};

module.exports = { list, getById, create, update, remove };
