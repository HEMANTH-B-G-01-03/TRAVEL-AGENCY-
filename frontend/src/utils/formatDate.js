const LOCALE = 'en-IN';

const toDate = (value) => {
  if (!value) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
};

export const formatDate = (value) => {
  const d = toDate(value);
  return d ? d.toLocaleDateString(LOCALE, { day: '2-digit', month: 'short', year: 'numeric' }) : '-';
};

export const formatTime = (value) => {
  const d = toDate(value);
  return d ? d.toLocaleTimeString(LOCALE, { hour: '2-digit', minute: '2-digit', hour12: true }) : '-';
};

export const formatDateTime = (value) => {
  const d = toDate(value);
  return d ? `${formatDate(d)}, ${formatTime(d)}` : '-';
};

export const formatDuration = (minutes) => {
  if (!minutes && minutes !== 0) return '-';
  const h = Math.floor(minutes / 60);
  const m = Math.round(minutes % 60);
  return h ? `${h}h${m ? ` ${m}m` : ''}` : `${m}m`;
};

const pad = (n) => String(n).padStart(2, '0');

export const toInputDate = (value) => {
  const d = toDate(value);
  return d ? `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}` : '';
};

export const toInputDateTime = (value) => {
  const d = toDate(value);
  return d ? `${toInputDate(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}` : '';
};
