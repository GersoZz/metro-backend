const request = require('supertest');
const buildApp = require('../../src/app');

const app = buildApp();

describe('GET /api/health', () => {
  it('responde 200 con status ok', async () => {
    const res = await request(app).get('/api/health');

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  it('expone el id del singleton de DatabaseConnection', async () => {
    const res = await request(app).get('/api/health');

    expect(res.body.database).toHaveProperty('singleton_instance_id');
    expect(typeof res.body.database.singleton_instance_id).toBe('number');
  });

  it('mantiene el mismo singleton entre peticiones', async () => {
    const a = await request(app).get('/api/health');
    const b = await request(app).get('/api/health');

    expect(a.body.database.singleton_instance_id)
      .toBe(b.body.database.singleton_instance_id);
  });
});
