const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
  plate: { type: String, required: true },
  vehicleId: { type: String, required: true },
  type: { type: String, required: true, enum: ['Bus Articulado', 'Alimentador'] },
  consortium: { type: String, default: null },
  km: { type: Number, default: 0 },
  state: { type: String, default: 'Operativo', enum: ['Operativo', 'En Taller', 'Alerta'] },
  lastReviewDate: { type: Date, default: null },
  notes: { type: String, default: null },
}, { timestamps: true });

module.exports = mongoose.model('Vehicle', vehicleSchema);
