const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  excerpt: { type: String },
  category: { type: String, enum: ['suc-khoe', 'thien-nhien', 'thuoc', 'dinh-duong'] },
  world: { type: String, enum: ['pharma', 'nature', 'both'], default: 'both' },
  image: { type: String, default: '' },
  published: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Blog', blogSchema);
