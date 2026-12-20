const Stop = require('../models/Stop');
const Route = require('../models/Route');
const Schedule = require('../models/Schedule');
const { addHours } = require('../utils/dateUtils');

module.exports = async ({ buses, drivers }) => {
  const stops = await Stop.insertMany([
    { name: 'Majestic Bus Stand', city: 'Bengaluru', latitude: 12.9777, longitude: 77.5713, landmark: 'Kempegowda Bus Station' },
    { name: 'Tumakuru Bus Stand', city: 'Tumakuru', latitude: 13.3392, longitude: 77.1139 },
    { name: 'Mysuru Suburban', city: 'Mysuru', latitude: 12.3052, longitude: 76.6552 },
    { name: 'Mangaluru KSRTC', city: 'Mangaluru', latitude: 12.8698, longitude: 74.8431 },
    { name: 'Hubballi New Stand', city: 'Hubballi', latitude: 15.3647, longitude: 75.124 },
  ]);
  const routes = await Route.insertMany([
    { name: 'BLR-MYS Express', source: 'Bengaluru', destination: 'Mysuru', distanceKm: 145, durationMinutes: 195, baseFare: 350, stops: [stops[0]._id, stops[2]._id] },
    { name: 'BLR-MNG Night', source: 'Bengaluru', destination: 'Mangaluru', distanceKm: 350, durationMinutes: 480, baseFare: 850, stops: [stops[0]._id, stops[3]._id] },
    { name: 'BLR-HBL Sleeper', source: 'Bengaluru', destination: 'Hubballi', distanceKm: 410, durationMinutes: 450, baseFare: 780, stops: [stops[0]._id, stops[1]._id, stops[4]._id] },
  ]);
  const tomorrow = addHours(new Date(), 24);
  const make = (i, route, hours, duration) => ({
    route: routes[route]._id,
    bus: buses[i]._id,
    driver: drivers[i]._id,
    departureTime: addHours(tomorrow, hours),
    arrivalTime: addHours(tomorrow, hours + duration),
    fare: routes[route].baseFare,
    availableSeats: buses[i].capacity,
    bookedSeats: [],
  });
  const schedules = await Schedule.insertMany([
    make(0, 0, 6, 3.5), make(1, 0, 14, 3.5), make(2, 1, 21, 8), make(0, 2, 22, 7.5),
  ]);
  return { stops, routes, schedules };
};
