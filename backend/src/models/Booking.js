const mongoose = require('mongoose');

const schema = new mongoose.Schema(
  {
    schedule: { type: mongoose.Schema.Types.ObjectId, ref: 'Schedule', required: [true, 'Schedule is required'] },
    passenger: { type: mongoose.Schema.Types.ObjectId, ref: 'Passenger', required: [true, 'Passenger is required'] },
    seatNumbers: [{ type: Number }],
    status: { type: String, trim: true, enum: ['pending', 'confirmed', 'cancelled'], default: 'pending' },
    bookingCode: { type: String, unique: true, sparse: true, trim: true },
    totalFare: { type: Number },
    refundAmount: { type: Number },
    bookedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', schema);
