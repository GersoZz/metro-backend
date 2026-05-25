const buildVehiclePayload = (overrides = {}) => ({
  plate: "ABC-123",
  vehicleId: "BUS-001",
  type: "Bus Articulado",
  consortium: "Lima Bus",
  km: 12000,
  state: "Operativo",
  ...overrides,
});

const buildRoutePayload = (overrides = {}) => ({
  code: "A",
  name: "Naranjal - Matellini",
  type: "Troncal",
  stops: 38,
  lengthKm: 33.5,
  frequencyMin: 4,
  buses: 60,
  state: "Activa",
  ...overrides,
});

const buildAlertPayload = (overrides = {}) => ({
  title: "Falla mecánica",
  description: "Motor sobrecalentado",
  unit: "BUS-001",
  route: "A",
  tone: "danger",
  resolved: false,
  ...overrides,
});

module.exports = {
  buildVehiclePayload,
  buildRoutePayload,
  buildAlertPayload,
};
