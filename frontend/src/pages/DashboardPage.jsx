import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Alert from '../components/common/Alert';
import Spinner from '../components/common/Spinner';
import { useAuth } from '../hooks/useAuth';
import { statsApi } from '../services/statsApi';
import { formatCurrency } from '../utils/formatCurrency';
import { formatDate, formatTime } from '../utils/formatDate';

function StaffDashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    statsApi.dashboard().then(setStats).catch((err) => setError(err.message));
  }, []);

  if (error) return <Alert type="error">{error}</Alert>;
  if (!stats) return <Spinner label="Loading the depot board" />;

  const tiles = [
    [stats.activeBuses + '/' + stats.buses, 'Buses in service'],
    [stats.tripsToday, 'Departures today'],
    [stats.routes, 'Routes'],
    [stats.drivers, 'Drivers'],
    [stats.bookings, 'Bookings'],
    [formatCurrency(stats.revenue), 'Revenue collected'],
  ];

  return (
    <>
      <div className="strip">
        {tiles.map(([value, label]) => (
          <div key={label}><strong>{value}</strong><span>{label}</span></div>
        ))}
      </div>

      <section className="board" aria-label="Upcoming departures">
        <h2>Next departures</h2>
        {stats.upcomingTrips.length === 0 ? (
          <p>No trips scheduled. <Link to="/schedules/new" style={{ color: 'var(--signal)' }}>Add a schedule</Link></p>
        ) : (
          <table>
            <thead><tr><th>Time</th><th>Date</th><th>Route</th><th>Bus</th><th>Seats left</th></tr></thead>
            <tbody>
              {stats.upcomingTrips.map((t) => (
                <tr key={t._id}>
                  <td className="time">{formatTime(t.departureTime)}</td>
                  <td>{formatDate(t.departureTime)}</td>
                  <td>{t.route?.name}</td>
                  <td>{t.bus?.registrationNumber}</td>
                  <td>{t.availableSeats}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </>
  );
}

export default function DashboardPage() {
  const { user, isStaff } = useAuth();

  return (
    <section>
      <header className="page-head">
        <div>
          <h1>Hello, {user.name.split(' ')[0]}</h1>
          <p className="muted">{isStaff ? 'Here is how the depot looks right now.' : 'Where are you headed next?'}</p>
        </div>
      </header>
      {isStaff ? (
        <StaffDashboard />
      ) : (
        <div className="empty">
          <h3>Find a bus</h3>
          <p className="muted">Search by city and date, pick your seats, and pay in one go.</p>
          <Link className="btn btn-primary" to="/search">Search trips</Link>
        </div>
      )}
    </section>
  );
}
