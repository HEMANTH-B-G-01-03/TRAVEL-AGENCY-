const mongoose = require('mongoose');
const { connectDB, disconnectDB } = require('../config/db');
const logger = require('../config/logger');
const seedUsers = require('./seedUsers');
const seedFleet = require('./seedFleet');
const seedNetwork = require('./seedNetwork');

const run = async () => {
  await connectDB();
  await mongoose.connection.dropDatabase();
  await seedUsers();
  const fleet = await seedFleet();
  const network = await seedNetwork(fleet);
  logger.info(`Seeded ${fleet.buses.length} buses, ${fleet.drivers.length} drivers, ${network.routes.length} routes, ${network.schedules.length} schedules`);
  logger.info('Logins: admin@busgo.com / Admin@123, staff@busgo.com / Staff@123, user@busgo.com / User@123');
  await disconnectDB();
};

run().catch((err) => {
  logger.error(err.message);
  process.exit(1);
});
