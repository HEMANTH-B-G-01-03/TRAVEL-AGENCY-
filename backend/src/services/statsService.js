const Bus = require('../models/Bus');
const Route = require('../models/Route');
const Driver = require('../models/Driver');
const Schedule = require('../models/Schedule');
const Booking = require('../models/Booking');
const Payment = require('../models/Payment');
const { startOfDay, endOfDay } = require('../utils/dateUtils');

const getDashboardStats = async () => {
  const [buses, activeBuses, routes, drivers, tripsToday, bookings, byStatus, revenue, upcoming] =
    await Promise.all([
      Bus.countDocuments(),
      Bus.countDocuments({ status: 'active' }),
      Route.countDocuments(),
      Driver.countDocuments(),
      Schedule.countDocuments({ departureTime: { $gte: startOfDay(), $lte: endOfDay() } }),
      Booking.countDocuments(),
      Booking.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
      Payment.aggregate([{ $match: { status: 'paid' } }, { $group: { _id: null, total: { $sum: '$amount' } } }]),
      Schedule.find({ status: 'scheduled', departureTime: { $gte: new Date() } })
        .sort({ departureTime: 1 })
        .limit(5)
        .populate('route', 'name source destination')
        .populate('bus', 'registrationNumber'),
    ]);

  return {
    buses,
    activeBuses,
    routes,
    drivers,
    tripsToday,
    bookings,
    bookingsByStatus: byStatus.reduce((acc, row) => ({ ...acc, [row._id]: row.count }), {}),
    revenue: revenue[0] ? revenue[0].total : 0,
    upcomingTrips: upcoming,
  };
};

module.exports = { getDashboardStats };
