const mongoose = require('mongoose');

const homeContentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subtitle: { type: String },
  description: { type: String },
  imageUrl: { type: String },
  section: { type: String, default: 'hero' }
}, { timestamps: true });

module.exports = mongoose.model('HomeContent', homeContentSchema);
