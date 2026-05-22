const mongoose = require('mongoose');

const routeSchema = new mongoose.Schema({
  code: { type: String, required: true },
  name: { type: String, required: true },
  type: { type: String, required: true, enum: ['Troncal', 'Expreso', 'Alimentador'] },
  stops: { type: Number },
  lengthKm: { type: Number },
  frequencyMin: { type: Number },
  buses: { type: Number },
  state: { type: String, enum: ['Activa', 'En Revisión', 'Suspendida'], default: 'Activa' },
}, { timestamps: true });

module.exports = mongoose.model('Route', routeSchema);
