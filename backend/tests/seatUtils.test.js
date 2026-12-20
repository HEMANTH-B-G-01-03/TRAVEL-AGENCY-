const { generateSeatMap, validateSeats } = require('../src/utils/seatUtils');

describe('seatUtils', () => {
  test('generateSeatMap marks booked seats', () => {
    const map = generateSeatMap(4, [2, 4]);
    expect(map.map((s) => s.isBooked)).toEqual([false, true, false, true]);
    expect(map[0].number).toBe(1);
  });

  test('rejects empty, duplicate, out of range and taken seats', () => {
    expect(validateSeats([], [], 10).valid).toBe(false);
    expect(validateSeats([1, 1], [], 10).valid).toBe(false);
    expect(validateSeats([11], [], 10).valid).toBe(false);
    expect(validateSeats([3], [3], 10).valid).toBe(false);
  });

  test('rejects more than six seats', () => {
    expect(validateSeats([1, 2, 3, 4, 5, 6, 7], [], 20).valid).toBe(false);
  });

  test('accepts a valid selection', () => {
    expect(validateSeats([1, 2], [5], 10)).toEqual({ valid: true, message: 'OK' });
  });
});
