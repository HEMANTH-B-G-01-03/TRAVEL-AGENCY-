const { getPagination, buildMeta, parseSort } = require('../src/utils/pagination');
const { buildFilter } = require('../src/utils/queryBuilder');

describe('pagination', () => {
  test('computes skip and clamps limit', () => {
    const p = getPagination({ page: '3', limit: '500' });
    expect(p).toMatchObject({ page: 3, limit: 100, skip: 200 });
  });

  test('parses sort strings', () => {
    expect(parseSort('-createdAt,name')).toEqual({ createdAt: -1, name: 1 });
    expect(parseSort('$where')).toEqual({});
  });

  test('buildMeta reports totals', () => {
    expect(buildMeta(25, 2, 10)).toMatchObject({ totalPages: 3, hasNext: true, hasPrev: true });
  });
});

describe('queryBuilder', () => {
  test('builds search and equality filters', () => {
    const filter = buildFilter({ search: 'a.b', status: 'active' }, { searchFields: ['name'], filterFields: ['status'] });
    expect(filter.status).toBe('active');
    expect(filter.$or[0].name.test('xA.Bx')).toBe(true);
    expect(filter.$or[0].name.test('xAzBx')).toBe(false);
  });
});
