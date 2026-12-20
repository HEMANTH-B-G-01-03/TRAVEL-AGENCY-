const mongoose = require('mongoose');

const schema = new mongoose.Schema(
  {
    schedule: { type: mongoose.Schema.Types.ObjectId, ref: 'Schedule', required: [true, 'Schedule is required'] },
    passenger: { type: mongoose.Schema.Types.ObjectId, ref: 'Passenger', required: [true, 'Passenger is required'] },
    rating: { type: Number, required: [true, 'Rating is required'], min: 1, max: 5 },
    comment: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Feedback', schema);
