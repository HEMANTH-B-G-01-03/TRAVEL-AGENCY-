const mongoose = require('mongoose');

const schema = new mongoose.Schema(
  {
    booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: [true, 'Booking is required'] },
    amount: { type: Number, required: [true, 'Amount is required'], min: 0 },
    method: { type: String, required: [true, 'Method is required'], trim: true, enum: ['card', 'upi', 'cash', 'netbanking'] },
    status: { type: String, trim: true, enum: ['pending', 'paid', 'failed', 'refunded'], default: 'pending' },
    transactionId: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Payment', schema);
