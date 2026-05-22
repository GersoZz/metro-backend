const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  unit: { type: String },
  route: { type: String },
  tone: { type: String, enum: ['danger', 'warning', 'info'] },
  resolved: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Alert', alertSchema);
