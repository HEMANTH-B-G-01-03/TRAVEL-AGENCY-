const mongoose = require('mongoose');

const schema = new mongoose.Schema(
  {
    registrationNumber: { type: String, required: [true, 'Registration no. is required'], unique: true, trim: true },
    model: { type: String, required: [true, 'Model is required'], trim: true },
    capacity: { type: Number, required: [true, 'Capacity is required'], min: 1, max: 80 },
    type: { type: String, required: [true, 'Type is required'], trim: true, enum: ['AC', 'NonAC', 'Sleeper', 'Luxury'] },
    status: { type: String, trim: true, enum: ['active', 'maintenance', 'retired'], default: 'active' },
    manufactureYear: { type: Number, min: 1990, max: 2100 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Bus', schema);
