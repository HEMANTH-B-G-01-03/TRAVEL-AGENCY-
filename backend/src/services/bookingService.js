const Booking = require('../models/Booking');
const ApiError = require('../utils/apiError');
const { getPagination, buildMeta } = require('../utils/pagination');
const { buildFilter } = require('../utils/queryBuilder');
const Schedule = require('../models/Schedule');
const Passenger = require('../models/Passenger');
const { validateSeats } = require('../utils/seatUtils');
const { calculateTotal, calculateRefund } = require('../utils/fareCalculator');
const { generateBookingCode } = require('../utils/idGenerator');
const { BOOKING_STATUS, ROLES } = require('../config/constants');

const SEARCH_FIELDS = ['bookingCode'];
const FILTER_FIELDS = ['status', 'schedule', 'passenger'];
const POPULATE = [{'path': 'schedule', 'populate': [{'path': 'route'}, {'path': 'bus'}]}, {'path': 'passenger'}];

const list = async (query = {}, user = null) => {
  const { page, limit, skip, sort } = getPagination(query);
  const filter = buildFilter(query, { searchFields: SEARCH_FIELDS, filterFields: FILTER_FIELDS });
  if (user && user.role === ROLES.USER) filter.bookedBy = user._id;
  const [items, total] = await Promise.all([
    Booking.find(filter).populate(POPULATE).sort(sort).skip(skip).limit(limit),
    Booking.countDocuments(filter),
  ]);
  return { items, meta: buildMeta(total, page, limit) };
};

const getById = async (id, user = null) => {
  const doc = await Booking.findById(id).populate(POPULATE);
  if (!doc) throw ApiError.notFound('Booking not found');
  if (user && user.role === ROLES.USER && String(doc.bookedBy) !== String(user._id)) {
    throw ApiError.forbidden('You cannot access this booking');
  }
  return doc;
};

const releaseSeats = (scheduleId, seats) =>
  Schedule.findByIdAndUpdate(scheduleId, {
    $pull: { bookedSeats: { $in: seats } },
    $inc: { availableSeats: seats.length },
  });

const create = async (data, user = null) => {
  const { schedule: scheduleId, passenger: passengerId, seatNumbers } = data;
  const schedule = await Schedule.findById(scheduleId).populate('bus');
  if (!schedule) throw ApiError.notFound('Schedule not found');
  if (schedule.status !== 'scheduled') throw ApiError.badRequest('This trip is not open for booking');
  if (schedule.departureTime <= new Date()) throw ApiError.badRequest('This trip has already departed');

  const passenger = await Passenger.findById(passengerId);
  if (!passenger) throw ApiError.notFound('Passenger not found');

  const check = validateSeats(seatNumbers, schedule.bookedSeats, schedule.bus.capacity);
  if (!check.valid) throw ApiError.badRequest(check.message);

  // Atomic reservation: succeeds only if none of the seats were taken in the meantime.
  const reserved = await Schedule.findOneAndUpdate(
    {
      _id: schedule._id,
      availableSeats: { $gte: seatNumbers.length },
      bookedSeats: { $not: { $elemMatch: { $in: seatNumbers } } },
    },
    { $push: { bookedSeats: { $each: seatNumbers } }, $inc: { availableSeats: -seatNumbers.length } },
    { new: true }
  );
  if (!reserved) throw ApiError.conflict('Selected seats were just taken, please choose other seats');

  const isStaff = user && user.role !== ROLES.USER;
  try {
    const doc = await Booking.create({
      schedule: schedule._id,
      passenger: passenger._id,
      seatNumbers,
      totalFare: calculateTotal(schedule.fare, seatNumbers.length),
      status: isStaff && data.status ? data.status : BOOKING_STATUS.PENDING,
      bookingCode: generateBookingCode(),
      bookedBy: user ? user._id : undefined,
    });
    return getById(doc._id);
  } catch (err) {
    await releaseSeats(schedule._id, seatNumbers);
    throw err;
  }
};

const update = async (id, data) => {
  const doc = await Booking
    .findByIdAndUpdate(id, data, { new: true, runValidators: true })
    .populate(POPULATE);
  if (!doc) throw ApiError.notFound('Booking not found');
  return doc;
};

const remove = async (id) => {
  const doc = await Booking.findByIdAndDelete(id);
  if (!doc) throw ApiError.notFound('Booking not found');
  return doc;
};

const listMine = (query, user) => list(query, { role: ROLES.USER, _id: user._id });

const cancel = async (id, user) => {
  const booking = await Booking.findById(id).populate('schedule');
  if (!booking) throw ApiError.notFound('Booking not found');
  if (user.role === ROLES.USER && String(booking.bookedBy) !== String(user._id)) {
    throw ApiError.forbidden('You cannot cancel this booking');
  }
  if (booking.status === BOOKING_STATUS.CANCELLED) throw ApiError.badRequest('Booking is already cancelled');
  if (booking.schedule.departureTime <= new Date()) throw ApiError.badRequest('Cannot cancel after departure');

  booking.refundAmount = calculateRefund(booking.totalFare, booking.schedule.departureTime);
  booking.status = BOOKING_STATUS.CANCELLED;
  await booking.save();
  await releaseSeats(booking.schedule._id, booking.seatNumbers);
  return getById(booking._id);
};

module.exports = { list, getById, create, update, remove, listMine, cancel };
