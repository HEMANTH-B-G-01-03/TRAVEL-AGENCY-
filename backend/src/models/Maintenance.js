const mongoose = require('mongoose');

const schema = new mongoose.Schema(
  {
    bus: { type: mongoose.Schema.Types.ObjectId, ref: 'Bus', required: [true, 'Bus is required'] },
    description: { type: String, required: [true, 'Description is required'], trim: true },
    cost: { type: Number, min: 0 },
    serviceDate: { type: Date, required: [true, 'Service Date is required'] },
    nextServiceDate: { type: Date },
    status: { type: String, trim: true, enum: ['scheduled', 'in_progress', 'done'], default: 'scheduled' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Maintenance', schema);
