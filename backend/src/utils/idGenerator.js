const crypto = require('crypto');

const randomChunk = (length) =>
  crypto.randomBytes(length).toString('hex').slice(0, length).toUpperCase();

const generateBookingCode = () => `BG-${randomChunk(6)}`;

const generateTransactionId = () => `TXN${Date.now().toString(36).toUpperCase()}${randomChunk(5)}`;

module.exports = { generateBookingCode, generateTransactionId };
