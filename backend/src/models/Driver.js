const mongoose = require('mongoose');

const schema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true },
    licenseNumber: { type: String, required: [true, 'License no. is required'], unique: true, trim: true },
    phone: { type: String, required: [true, 'Phone is required'], trim: true },
    email: { type: String, trim: true },
    experienceYears: { type: Number, min: 0, max: 60 },
    status: { type: String, trim: true, enum: ['available', 'on_trip', 'off_duty'], default: 'available' },
    assignedBus: { type: mongoose.Schema.Types.ObjectId, ref: 'Bus' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Driver', schema);
