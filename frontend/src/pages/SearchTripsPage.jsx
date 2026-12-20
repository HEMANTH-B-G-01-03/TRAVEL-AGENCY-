import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Alert from '../components/common/Alert';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import EmptyState from '../components/common/EmptyState';
import Input from '../components/common/Input';
import Spinner from '../components/common/Spinner';
import { scheduleApi } from '../services/scheduleApi';
import { formatCurrency } from '../utils/formatCurrency';
import { formatDate, formatDuration, formatTime, toInputDate } from '../utils/formatDate';

export default function SearchTripsPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState({ source: '', destination: '', date: toInputDate(new Date()) });
  const [trips, setTrips] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const set = (key) => (value) => setQuery((q) => ({ ...q, [key]: value }));

  const search = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const params = Object.fromEntries(Object.entries(query).filter(([, v]) => v));
      setTrips(await scheduleApi.search(params));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <header className="page-head">
        <div>
          <h1>Find a bus</h1>
          <p className="muted">Leave a city blank to see every route on that day.</p>
        </div>
      </header>

      <form className="search-form" onSubmit={search}>
        <Input label="From" value={query.source} onChange={set('source')} placeholder="Bengaluru" />
        <Input label="To" value={query.destination} onChange={set('destination')} placeholder="Mysuru" />
        <Input label="Date" type="date" value={query.date} onChange={set('date')} />
        <Button type="submit" loading={loading}>Search trips</Button>
      </form>

      {error && <Alert type="error">{error}</Alert>}
      {loading && <Spinner label="Looking for buses" />}

      {!loading && trips && trips.length === 0 && (
        <EmptyState title="No buses match" message="Try another date or loosen the cities." />
      )}

      {!loading && trips && trips.map((trip) => (
        <article key={trip._id} className="trip">
          <div>
            <div className="trip-time">{formatTime(trip.departureTime)}</div>
            <small className="muted">{formatDate(trip.departureTime)}</small>
          </div>
          <div>
            <h3>{trip.route?.source} to {trip.route?.destination}</h3>
            <p className="muted" style={{ margin: 0 }}>
              {formatDuration(trip.route?.durationMinutes)} - {trip.bus?.type} - {trip.bus?.model}{' '}
              <Badge value={trip.availableSeats > 5 ? 'available' : 'pending'} /> {trip.availableSeats} seats left
            </p>
          </div>
          <div className="trip-fare">
            <strong>{formatCurrency(trip.fare)}</strong>
            <Button size="sm" onClick={() => navigate(`/book/${trip._id}`)}>Choose seats</Button>
          </div>
        </article>
      ))}
    </section>
  );
}
