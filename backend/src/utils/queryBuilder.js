const escapeRegex = (value) => String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const buildFilter = (query = {}, { searchFields = [], filterFields = [] } = {}) => {
  const filter = {};

  filterFields.forEach((field) => {
    const value = query[field];
    if (value !== undefined && value !== '') filter[field] = value;
  });

  const term = typeof query.search === 'string' ? query.search.trim() : '';
  if (term && searchFields.length) {
    const regex = new RegExp(escapeRegex(term), 'i');
    filter.$or = searchFields.map((field) => ({ [field]: regex }));
  }

  return filter;
};

module.exports = { buildFilter, escapeRegex };
