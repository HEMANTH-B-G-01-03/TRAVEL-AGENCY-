const mongoose = require('mongoose');
const env = require('./env');
const logger = require('./logger');

const connectDB = async (uri = env.mongoUri) => {
  mongoose.set('strictQuery', true);
  await mongoose.connect(uri);
  logger.info(`MongoDB connected: ${mongoose.connection.host}`);
  return mongoose.connection;
};

const disconnectDB = async () => mongoose.disconnect();

module.exports = { connectDB, disconnectDB };
