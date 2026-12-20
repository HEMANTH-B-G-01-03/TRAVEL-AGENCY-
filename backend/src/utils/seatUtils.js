const { MAX_SEATS_PER_BOOKING } = require('../config/constants');

const generateSeatMap = (capacity, bookedSeats = []) => {
  const taken = new Set(bookedSeats);
  return Array.from({ length: capacity }, (_, i) => ({ number: i + 1, isBooked: taken.has(i + 1) }));
};

const validateSeats = (requested, bookedSeats = [], capacity) => {
  if (!Array.isArray(requested) || requested.length === 0) {
    return { valid: false, message: 'Select at least one seat' };
  }
  if (requested.length > MAX_SEATS_PER_BOOKING) {
    return { valid: false, message: `You can book at most ${MAX_SEATS_PER_BOOKING} seats at a time` };
  }
  if (new Set(requested).size !== requested.length) {
    return { valid: false, message: 'Duplicate seat numbers in request' };
  }
  const outOfRange = requested.find((s) => !Number.isInteger(s) || s < 1 || s > capacity);
  if (outOfRange !== undefined) {
    return { valid: false, message: `Seat ${outOfRange} does not exist on this bus` };
  }
  const taken = new Set(bookedSeats);
  const clash = requested.find((s) => taken.has(s));
  if (clash !== undefined) return { valid: false, message: `Seat ${clash} is already booked` };
  return { valid: true, message: 'OK' };
};

module.exports = { generateSeatMap, validateSeats };
