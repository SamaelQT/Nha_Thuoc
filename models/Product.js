const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  ingredients: { type: String },
  usage: { type: String },
  price: { type: Number, required: true },
  originalPrice: { type: Number },
  category: {
    type: String,
    enum: ['thuoc-nhap-khau', 'thuoc-bo', 'tim-mach', 'vitamin', 'gung-nghe', 'thao-moc', 'thuc-pham-sach'],
    required: true
  },
  world: { type: String, enum: ['pharma', 'nature'], required: true },
  image: { type: String, default: '' },
  images: [{ type: String }],
  inStock: { type: Boolean, default: true },
  featured: { type: Boolean, default: false },
  tags: [String]
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
