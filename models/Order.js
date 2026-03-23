const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  note: { type: String },
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    productName: String,
    quantity: Number,
    price: Number
  }],
  totalAmount: { type: Number, required: true },
  status: {
    type: String,
    enum: ['cho-xu-ly', 'dang-giao', 'da-giao', 'huy'],
    default: 'cho-xu-ly'
  }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
