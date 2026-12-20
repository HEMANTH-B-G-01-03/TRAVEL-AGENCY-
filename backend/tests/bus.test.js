const request = require('supertest');
const db = require('./setup');
const app = require('../src/app');
const User = require('../src/models/User');

beforeAll(db.connect);
afterEach(db.clear);
afterAll(db.disconnect);

const tokenFor = async (role) => {
  await User.create({ name: role, email: `${role}@test.com`, password: 'secret12', role });
  const res = await request(app).post('/api/auth/login').send({ email: `${role}@test.com`, password: 'secret12' });
  return res.body.data.token;
};

const bus = { registrationNumber: 'KA01TEST1', model: 'Volvo', capacity: 40, type: 'AC' };

describe('bus API', () => {
  test('admin can create, list, update and delete buses', async () => {
    const token = await tokenFor('admin');
    const auth = { Authorization: `Bearer ${token}` };

    const created = await request(app).post('/api/buses').set(auth).send(bus);
    expect(created.status).toBe(201);
    const id = created.body.data._id;

    const list = await request(app).get('/api/buses?search=volvo').set(auth);
    expect(list.body.data).toHaveLength(1);
    expect(list.body.meta.total).toBe(1);

    const updated = await request(app).put(`/api/buses/${id}`).set(auth).send({ status: 'maintenance' });
    expect(updated.body.data.status).toBe('maintenance');

    const removed = await request(app).delete(`/api/buses/${id}`).set(auth);
    expect(removed.status).toBe(200);
  });

  test('regular users cannot create buses', async () => {
    const token = await tokenFor('user');
    const res = await request(app).post('/api/buses').set('Authorization', `Bearer ${token}`).send(bus);
    expect(res.status).toBe(403);
  });

  test('validation errors return 400 and duplicates 409', async () => {
    const token = await tokenFor('admin');
    const auth = { Authorization: `Bearer ${token}` };
    const invalid = await request(app).post('/api/buses').set(auth).send({ model: 'x' });
    expect(invalid.status).toBe(400);
    await request(app).post('/api/buses').set(auth).send(bus);
    const dup = await request(app).post('/api/buses').set(auth).send(bus);
    expect(dup.status).toBe(409);
  });
});
