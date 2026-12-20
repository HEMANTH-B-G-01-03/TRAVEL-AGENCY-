const mongoose = require('mongoose');

const schema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true },
    source: { type: String, required: [true, 'Source is required'], trim: true },
    destination: { type: String, required: [true, 'Destination is required'], trim: true },
    distanceKm: { type: Number, required: [true, 'Distance (km) is required'], min: 1 },
    durationMinutes: { type: Number, required: [true, 'Duration (min) is required'], min: 1 },
    baseFare: { type: Number, required: [true, 'Base Fare is required'], min: 0 },
    stops: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Stop' }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Route', schema);
