const TONES = {
  success: ['active', 'available', 'confirmed', 'paid', 'done', 'completed'],
  warn: ['pending', 'scheduled', 'in_progress', 'maintenance', 'running', 'on_trip'],
  danger: ['cancelled', 'failed', 'retired', 'refunded', 'off_duty'],
};

const toneOf = (value) =>
  Object.keys(TONES).find((tone) => TONES[tone].includes(String(value).toLowerCase())) || 'neutral';

export default function Badge({ value }) {
  const label = String(value).replace(/_/g, ' ');
  return <span className={`badge badge-${toneOf(value)}`}>{label}</span>;
}
