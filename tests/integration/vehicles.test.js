const request = require('supertest');
const buildApp = require('../../src/app');
const Vehicle = require('../../src/models/Vehicle');
const { buildVehiclePayload } = require('../helpers/factories');

const app = buildApp();

describe('Vehicles API', () => {
  describe('GET /api/vehicles', () => {
    it('devuelve [] cuando no hay vehículos', async () => {
      const res = await request(app).get('/api/vehicles');
      expect(res.status).toBe(200);
      expect(res.body).toEqual([]);
    });

    it('devuelve los vehículos persistidos', async () => {
      await Vehicle.create(buildVehiclePayload());
      await Vehicle.create(buildVehiclePayload({
        plate: 'DEF-456',
        vehicleId: 'BUS-002',
      }));

      const res = await request(app).get('/api/vehicles');

      expect(res.status).toBe(200);
      expect(res.body).toHaveLength(2);
      expect(res.body.map(v => v.plate).sort())
        .toEqual(['ABC-123', 'DEF-456']);
    });
  });

  describe('POST /api/vehicles', () => {
    it('crea un vehículo válido', async () => {
      const payload = buildVehiclePayload();

      const res = await request(app).post('/api/vehicles').send(payload);

      expect(res.status).toBe(201);
      expect(res.body.vehicle).toMatchObject({
        plate: payload.plate,
        vehicleId: payload.vehicleId,
        type: payload.type,
        state: 'Operativo',
      });
    });

    it('persiste el vehículo en MongoDB', async () => {
      const payload = buildVehiclePayload({ plate: 'XYZ-001' });

      await request(app).post('/api/vehicles').send(payload);

      const stored = await Vehicle.findOne({ plate: 'XYZ-001' });
      expect(stored).not.toBeNull();
      expect(stored.km).toBe(payload.km);
    });

    it('rechaza un type fuera del enum (validación de Mongoose)', async () => {
      const res = await request(app)
        .post('/api/vehicles')
        .send(buildVehiclePayload({ type: 'Motocicleta' }));

      expect(res.status).toBe(400);
      expect(res.body.error).toBeDefined();
    });

    it('rechaza si faltan campos obligatorios', async () => {
      const res = await request(app)
        .post('/api/vehicles')
        .send({ plate: 'ABC-000' });

      expect(res.status).toBe(400);
      expect(res.body.error).toMatch(/obligatorios/);
    });

    it('aplica valores defaults cuando no se envían opcionales', async () => {
      const minimal = {
        plate: 'MIN-001',
        vehicleId: 'BUS-MIN',
        type: 'Alimentador',
      };

      const res = await request(app).post('/api/vehicles').send(minimal);

      expect(res.status).toBe(201);
      expect(res.body.vehicle.state).toBe('Operativo');
      expect(res.body.vehicle.km).toBe(0);
      expect(res.body.vehicle.consortium).toBeNull();
    });
  });
});
