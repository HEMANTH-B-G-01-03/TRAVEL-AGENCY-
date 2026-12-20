const ROLES = Object.freeze({ ADMIN: 'admin', STAFF: 'staff', USER: 'user' });

const BOOKING_STATUS = Object.freeze({
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  CANCELLED: 'cancelled',
});

const SCHEDULE_STATUS = Object.freeze({
  SCHEDULED: 'scheduled',
  RUNNING: 'running',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
});

const MAX_SEATS_PER_BOOKING = 6;
const TAX_PERCENT = 5;

module.exports = { ROLES, BOOKING_STATUS, SCHEDULE_STATUS, MAX_SEATS_PER_BOOKING, TAX_PERCENT };
