const startOfDay = (date = new Date()) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
};

const endOfDay = (date = new Date()) => {
  const d = new Date(date);
  d.setHours(23, 59, 59, 999);
  return d;
};

const addHours = (date, hours) => new Date(new Date(date).getTime() + hours * 3600 * 1000);

const hoursBetween = (from, to) => (new Date(to).getTime() - new Date(from).getTime()) / 3600000;

const isPast = (date) => new Date(date).getTime() < Date.now();

module.exports = { startOfDay, endOfDay, addHours, hoursBetween, isPast };
