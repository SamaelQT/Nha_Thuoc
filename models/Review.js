const mongoose = require('mongoose');
const reviewSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  content: { type: String, required: true },
  stars: { type: Number, min: 1, max: 5, default: 5 },
  productBought: { type: String },
  avatar: { type: String, default: '' },
  published: { type: Boolean, default: true }
}, { timestamps: true });
module.exports = mongoose.model('Review', reviewSchema);
