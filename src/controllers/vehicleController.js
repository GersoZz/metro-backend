const Vehicle = require('../models/Vehicle');
const VehicleBuilder = require('../patterns/VehicleBuilder');

exports.getVehicles = async (_req, res) => {
  try {
    const vehicles = await Vehicle.find();
    res.json(vehicles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createVehicle = async (req, res) => {
  try {
    const { plate, vehicleId, type, consortium, km, state, lastReviewDate, notes } = req.body;

    const vehicleData = new VehicleBuilder(plate, vehicleId, type)
      .withConsortium(consortium)
      .withKm(km)
      .withState(state)
      .withLastReviewDate(lastReviewDate)
      .withNotes(notes)
      .build();

    const vehicle = await Vehicle.create(vehicleData);
    res.status(201).json({ message: 'Vehículo creado con Builder Pattern', vehicle });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
