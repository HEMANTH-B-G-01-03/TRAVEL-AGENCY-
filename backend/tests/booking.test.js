const request = require('supertest');
const db = require('./setup');
const app = require('../src/app');
const User = require('../src/models/User');
const Schedule = require('../src/models/Schedule');

beforeAll(db.connect);
afterEach(db.clear);
afterAll(db.disconnect);

const login = async (email) => {
  const res = await request(app).post('/api/auth/login').send({ email, password: 'secret12' });
  return { Authorization: `Bearer ${res.body.data.token}` };
};

const setup = async () => {
  await User.create({ name: 'Admin', email: 'admin@t.com', password: 'secret12', role: 'admin' });
  await User.create({ name: 'Rider', email: 'rider@t.com', password: 'secret12', role: 'user' });
  const admin = await login('admin@t.com');
  const rider = await login('rider@t.com');

  const bus = (await request(app).post('/api/buses').set(admin).send({ registrationNumber: 'KA01B', model: 'Volvo', capacity: 10, type: 'AC' })).body.data;
  const route = (await request(app).post('/api/routes').set(admin).send({ name: 'A-B', source: 'A', destination: 'B', distanceKm: 100, durationMinutes: 120, baseFare: 100 })).body.data;
  const driver = (await request(app).post('/api/drivers').set(admin).send({ name: 'Drv', licenseNumber: 'L1', phone: '999' })).body.data;
  const departure = new Date(Date.now() + 48 * 3600 * 1000);
  const schedule = (await request(app).post('/api/schedules').set(admin).send({
    route: route._id, bus: bus._id, driver: driver._id,
    departureTime: departure.toISOString(), arrivalTime: new Date(departure.getTime() + 7200000).toISOString(), fare: 100,
  })).body.data;
  const passenger = (await request(app).post('/api/passengers').set(rider).send({ name: 'Asha', age: 28, gender: 'female' })).body.data;
  return { admin, rider, schedule, passenger };
};

describe('booking flow', () => {
  test('books seats, blocks double booking, and restores seats on cancel', async () => {
    const { rider, schedule, passenger } = await setup();
    expect(schedule.availableSeats).toBe(10);

    const first = await request(app).post('/api/bookings').set(rider)
      .send({ schedule: schedule._id, passenger: passenger._id, seatNumbers: [1, 2] });
    expect(first.status).toBe(201);
    expect(first.body.data.totalFare).toBe(210);
    expect(first.body.data.bookingCode).toMatch(/^BG-/);

    const clash = await request(app).post('/api/bookings').set(rider)
      .send({ schedule: schedule._id, passenger: passenger._id, seatNumbers: [2, 3] });
    expect(clash.status).toBe(400);

    const afterBooking = await Schedule.findById(schedule._id);
    expect(afterBooking.availableSeats).toBe(8);

    const cancelled = await request(app).patch(`/api/bookings/${first.body.data._id}/cancel`).set(rider);
    expect(cancelled.body.data.status).toBe('cancelled');
    expect(cancelled.body.data.refundAmount).toBe(189);

    const restored = await Schedule.findById(schedule._id);
    expect(restored.availableSeats).toBe(10);
  });

  test('users only see their own bookings and can search trips', async () => {
    const { rider, admin, schedule, passenger } = await setup();
    await request(app).post('/api/bookings').set(rider)
      .send({ schedule: schedule._id, passenger: passenger._id, seatNumbers: [5] });

    const mine = await request(app).get('/api/bookings/mine').set(rider);
    expect(mine.body.data).toHaveLength(1);
    const all = await request(app).get('/api/bookings').set(admin);
    expect(all.body.data).toHaveLength(1);

    const search = await request(app).get('/api/schedules/search?source=a&destination=b').set(rider);
    expect(search.body.data).toHaveLength(1);

    const seats = await request(app).get(`/api/schedules/${schedule._id}/seats`).set(rider);
    expect(seats.body.data.seats.find((s) => s.number === 5).isBooked).toBe(true);
  });
});
