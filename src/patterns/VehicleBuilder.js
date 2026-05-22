class VehicleBuilder {
  constructor(plate, vehicleId, type) {
    this.plate = plate;
    this.vehicleId = vehicleId;
    this.type = type;
    this.state = 'Operativo';
    this.consortium = null;
    this.km = 0;
    this.lastReviewDate = null;
    this.notes = null;
  }

  withConsortium(consortium) { this.consortium = consortium; return this; }
  withKm(km) { this.km = km; return this; }
  withState(state) { this.state = state; return this; }
  withLastReviewDate(date) { this.lastReviewDate = date; return this; }
  withNotes(notes) { this.notes = notes; return this; }

  build() {
    if (!this.plate || !this.vehicleId || !this.type) {
      throw new Error('VehicleBuilder: plate, vehicleId y type son obligatorios');
    }
    return {
      plate: this.plate,
      vehicleId: this.vehicleId,
      type: this.type,
      consortium: this.consortium,
      km: this.km,
      state: this.state,
      lastReviewDate: this.lastReviewDate,
      notes: this.notes,
    };
  }
}

module.exports = VehicleBuilder;
