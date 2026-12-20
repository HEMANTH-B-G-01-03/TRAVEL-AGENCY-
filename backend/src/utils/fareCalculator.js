const { TAX_PERCENT } = require('../config/constants');
const { hoursBetween } = require('./dateUtils');

const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

const calculateTotal = (baseFare, seatCount, { taxPercent = TAX_PERCENT, discountPercent = 0 } = {}) => {
  const subtotal = baseFare * seatCount;
  const discounted = subtotal * (1 - discountPercent / 100);
  return round2(discounted * (1 + taxPercent / 100));
};

// Refund policy: 90% (24h+), 50% (6h+), 25% (2h+), otherwise nothing.
const refundPercent = (departureTime, now = new Date()) => {
  const hours = hoursBetween(now, departureTime);
  if (hours >= 24) return 90;
  if (hours >= 6) return 50;
  if (hours >= 2) return 25;
  return 0;
};

const calculateRefund = (totalFare, departureTime, now = new Date()) =>
  round2((totalFare * refundPercent(departureTime, now)) / 100);

module.exports = { calculateTotal, calculateRefund, refundPercent, round2 };
