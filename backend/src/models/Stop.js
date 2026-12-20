const mongoose = require('mongoose');

const schema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true },
    city: { type: String, required: [true, 'City is required'], trim: true },
    latitude: { type: Number, min: -90, max: 90 },
    longitude: { type: Number, min: -180, max: 180 },
    landmark: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Stop', schema);
