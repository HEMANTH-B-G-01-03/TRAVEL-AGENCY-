const mongoose = require('mongoose');

const schema = new mongoose.Schema(
  {
    route: { type: mongoose.Schema.Types.ObjectId, ref: 'Route', required: [true, 'Route is required'] },
    bus: { type: mongoose.Schema.Types.ObjectId, ref: 'Bus', required: [true, 'Bus is required'] },
    driver: { type: mongoose.Schema.Types.ObjectId, ref: 'Driver', required: [true, 'Driver is required'] },
    departureTime: { type: Date, required: [true, 'Departure Time is required'] },
    arrivalTime: { type: Date, required: [true, 'Arrival Time is required'] },
    fare: { type: Number, required: [true, 'Fare per seat is required'], min: 0 },
    status: { type: String, trim: true, enum: ['scheduled', 'running', 'completed', 'cancelled'], default: 'scheduled' },
    availableSeats: { type: Number, min: 0 },
    bookedSeats: [{ type: Number }],
  },
  { timestamps: true }
);

schema.index({ route: 1, departureTime: 1 });
schema.index({ bus: 1, departureTime: 1 });

module.exports = mongoose.model('Schedule', schema);
