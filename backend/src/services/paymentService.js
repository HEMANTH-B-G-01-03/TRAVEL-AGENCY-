const Payment = require('../models/Payment');
const ApiError = require('../utils/apiError');
const { getPagination, buildMeta } = require('../utils/pagination');
const { buildFilter } = require('../utils/queryBuilder');
const Booking = require('../models/Booking');
const { generateTransactionId } = require('../utils/idGenerator');

const SEARCH_FIELDS = ['transactionId'];
const FILTER_FIELDS = ['status', 'method', 'booking'];
const POPULATE = [{'path': 'booking'}];

const list = async (query = {}, user = null) => {
  const { page, limit, skip, sort } = getPagination(query);
  const filter = buildFilter(query, { searchFields: SEARCH_FIELDS, filterFields: FILTER_FIELDS });

  const [items, total] = await Promise.all([
    Payment.find(filter).populate(POPULATE).sort(sort).skip(skip).limit(limit),
    Payment.countDocuments(filter),
  ]);
  return { items, meta: buildMeta(total, page, limit) };
};

const getById = async (id, user = null) => {
  const doc = await Payment.findById(id).populate(POPULATE);
  if (!doc) throw ApiError.notFound('Payment not found');

  return doc;
};

const create = async (data) => {
  const booking = await Booking.findById(data.booking);
  if (!booking) throw ApiError.notFound('Booking not found');
  if (booking.status === 'cancelled') throw ApiError.badRequest('Cannot pay for a cancelled booking');
  if (Number(data.amount) !== Number(booking.totalFare)) {
    throw ApiError.badRequest(`Amount must equal the booking total of ${booking.totalFare}`);
  }
  const doc = await Payment.create({
    ...data,
    status: data.status || 'paid',
    transactionId: generateTransactionId(),
  });
  if (doc.status === 'paid') await Booking.findByIdAndUpdate(booking._id, { status: 'confirmed' });
  return getById(doc._id);
};

const update = async (id, data) => {
  const doc = await Payment
    .findByIdAndUpdate(id, data, { new: true, runValidators: true })
    .populate(POPULATE);
  if (!doc) throw ApiError.notFound('Payment not found');
  return doc;
};

const remove = async (id) => {
  const doc = await Payment.findByIdAndDelete(id);
  if (!doc) throw ApiError.notFound('Payment not found');
  return doc;
};

module.exports = { list, getById, create, update, remove };
