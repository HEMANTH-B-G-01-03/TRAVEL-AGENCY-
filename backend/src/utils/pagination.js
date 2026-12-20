const parseSort = (sort) => {
  if (!sort) return { createdAt: -1 };
  return String(sort)
    .split(',')
    .filter((field) => /^-?[A-Za-z_.]+$/.test(field))
    .reduce((acc, field) => {
      if (field.startsWith('-')) acc[field.slice(1)] = -1;
      else acc[field] = 1;
      return acc;
    }, {});
};

const getPagination = (query = {}, { defaultLimit = 10, maxLimit = 100 } = {}) => {
  const page = Math.max(parseInt(query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(query.limit, 10) || defaultLimit, 1), maxLimit);
  const sort = parseSort(query.sort);
  return { page, limit, skip: (page - 1) * limit, sort: Object.keys(sort).length ? sort : { createdAt: -1 } };
};

const buildMeta = (total, page, limit) => ({
  total,
  page,
  limit,
  totalPages: Math.max(Math.ceil(total / limit), 1),
  hasNext: page * limit < total,
  hasPrev: page > 1,
});

module.exports = { getPagination, buildMeta, parseSort };
