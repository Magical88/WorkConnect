const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, default: 'Admin' },
  content: { type: String, required: true },
  language: { type: String, enum: ['en', 'fr'], default: 'en' },
}, { timestamps: true });

module.exports = mongoose.model('Blog', blogSchema);
