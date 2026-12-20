const mongoose = require('mongoose');

const schema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true },
    age: { type: Number, required: [true, 'Age is required'], min: 0, max: 120 },
    gender: { type: String, required: [true, 'Gender is required'], trim: true, enum: ['male', 'female', 'other'] },
    phone: { type: String, trim: true },
    email: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Passenger', schema);
