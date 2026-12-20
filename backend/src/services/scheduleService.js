const Schedule = require('../models/Schedule');
const ApiError = require('../utils/apiError');
const { getPagination, buildMeta } = require('../utils/pagination');
const { buildFilter } = require('../utils/queryBuilder');
const Route = require('../models/Route');
const Bus = require('../models/Bus');
const { startOfDay, endOfDay } = require('../utils/dateUtils');
const { generateSeatMap } = require('../utils/seatUtils');
const { escapeRegex } = require('../utils/queryBuilder');

const SEARCH_FIELDS = [];
const FILTER_FIELDS = ['status', 'route', 'bus', 'driver'];
const POPULATE = [{'path': 'route'}, {'path': 'bus'}, {'path': 'driver'}];

const list = async (query = {}, user = null) => {
  const { page, limit, skip, sort } = getPagination(query);
  const filter = buildFilter(query, { searchFields: SEARCH_FIELDS, filterFields: FILTER_FIELDS });

  const [items, total] = await Promise.all([
    Schedule.find(filter).populate(POPULATE).sort(sort).skip(skip).limit(limit),
    Schedule.countDocuments(filter),
  ]);
  return { items, meta: buildMeta(total, page, limit) };
};

const getById = async (id, user = null) => {
  const doc = await Schedule.findById(id).populate(POPULATE);
  if (!doc) throw ApiError.notFound('Schedule not found');

  return doc;
};

const create = async (data) => {
  const bus = await Bus.findById(data.bus);
  if (!bus) throw ApiError.notFound('Bus not found');
  if (bus.status !== 'active') throw ApiError.badRequest('Bus is not active');
  if (new Date(data.arrivalTime) <= new Date(data.departureTime)) {
    throw ApiError.badRequest('Arrival time must be after departure time');
  }
  const doc = await Schedule.create({ ...data, availableSeats: bus.capacity, bookedSeats: [] });
  return getById(doc._id);
};

const update = async (id, data) => {
  const doc = await Schedule
    .findByIdAndUpdate(id, data, { new: true, runValidators: true })
    .populate(POPULATE);
  if (!doc) throw ApiError.notFound('Schedule not found');
  return doc;
};

const remove = async (id) => {
  const doc = await Schedule.findByIdAndDelete(id);
  if (!doc) throw ApiError.notFound('Schedule not found');
  return doc;
};

const exactMatch = (value) => new RegExp(`^${escapeRegex(value.trim())}$`, 'i');

const searchTrips = async ({ source, destination, date } = {}) => {
  const routeFilter = {};
  if (source) routeFilter.source = exactMatch(source);
  if (destination) routeFilter.destination = exactMatch(destination);
  const routes = await Route.find(routeFilter).select('_id');

  const filter = {
    route: { $in: routes.map((r) => r._id) },
    status: 'scheduled',
    availableSeats: { $gt: 0 },
  };
  if (date) {
    const day = new Date(date);
    filter.departureTime = { $gte: startOfDay(day), $lte: endOfDay(day) };
  } else {
    filter.departureTime = { $gte: new Date() };
  }
  return Schedule.find(filter).populate(POPULATE).sort({ departureTime: 1 });
};

const getSeatMap = async (id) => {
  const schedule = await Schedule.findById(id).populate('bus');
  if (!schedule) throw ApiError.notFound('Schedule not found');
  return {
    scheduleId: schedule._id,
    capacity: schedule.bus.capacity,
    availableSeats: schedule.availableSeats,
    fare: schedule.fare,
    seats: generateSeatMap(schedule.bus.capacity, schedule.bookedSeats),
  };
};

module.exports = { list, getById, create, update, remove, searchTrips, getSeatMap };
