const env = require('./env');

const stamp = () => new Date().toISOString();
const silent = env.isTest;

const log = (level, message, meta) => {
  if (silent) return;
  const line = `[${stamp()}] ${level.toUpperCase()} ${message}`;
  const out = level === 'error' ? console.error : console.log;
  meta ? out(line, meta) : out(line);
};

module.exports = {
  info: (msg, meta) => log('info', msg, meta),
  warn: (msg, meta) => log('warn', msg, meta),
  error: (msg, meta) => log('error', msg, meta),
  debug: (msg, meta) => env.isDev && log('debug', msg, meta),
  stream: { write: (line) => log('info', line.trim()) },
};
