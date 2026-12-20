const { calculateTotal, calculateRefund, refundPercent } = require('../src/utils/fareCalculator');
const { addHours } = require('../src/utils/dateUtils');

describe('fareCalculator', () => {
  test('adds 5% tax by default', () => {
    expect(calculateTotal(100, 2)).toBe(210);
  });

  test('applies discount before tax', () => {
    expect(calculateTotal(200, 1, { discountPercent: 10 })).toBe(189);
  });

  test('refund tiers depend on time to departure', () => {
    const now = new Date();
    expect(refundPercent(addHours(now, 48), now)).toBe(90);
    expect(refundPercent(addHours(now, 10), now)).toBe(50);
    expect(refundPercent(addHours(now, 3), now)).toBe(25);
    expect(refundPercent(addHours(now, 1), now)).toBe(0);
  });

  test('calculates refund amount', () => {
    const now = new Date();
    expect(calculateRefund(1000, addHours(now, 30), now)).toBe(900);
  });
});
