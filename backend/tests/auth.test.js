const request = require('supertest');
const db = require('./setup');
const app = require('../src/app');

beforeAll(db.connect);
afterEach(db.clear);
afterAll(db.disconnect);

const payload = { name: 'Test Rider', email: 'rider@test.com', password: 'secret12' };

describe('auth API', () => {
  test('registers and returns a token', async () => {
    const res = await request(app).post('/api/auth/register').send(payload);
    expect(res.status).toBe(201);
    expect(res.body.data.token).toBeDefined();
    expect(res.body.data.user.password).toBeUndefined();
    expect(res.body.data.user.role).toBe('user');
  });

  test('rejects duplicate email', async () => {
    await request(app).post('/api/auth/register').send(payload);
    const res = await request(app).post('/api/auth/register').send(payload);
    expect(res.status).toBe(409);
  });

  test('logs in and fetches profile', async () => {
    await request(app).post('/api/auth/register').send(payload);
    const login = await request(app).post('/api/auth/login').send({ email: payload.email, password: payload.password });
    expect(login.status).toBe(200);
    const me = await request(app).get('/api/auth/me').set('Authorization', `Bearer ${login.body.data.token}`);
    expect(me.body.data.email).toBe(payload.email);
  });

  test('rejects wrong password and missing token', async () => {
    await request(app).post('/api/auth/register').send(payload);
    const bad = await request(app).post('/api/auth/login').send({ email: payload.email, password: 'nope-nope' });
    expect(bad.status).toBe(401);
    const noToken = await request(app).get('/api/auth/me');
    expect(noToken.status).toBe(401);
  });
});
