import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Alert from '../components/common/Alert';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import ConfirmDialog from '../components/common/ConfirmDialog';
import EmptyState from '../components/common/EmptyState';
import Spinner from '../components/common/Spinner';
import { useToast } from '../context/ToastContext';
import { bookingApi } from '../services/bookingApi';
import { paymentApi } from '../services/paymentApi';
import { formatCurrency } from '../utils/formatCurrency';
import { formatDateTime } from '../utils/formatDate';

export default function MyBookingsPage() {
  const toast = useToast();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [target, setTarget] = useState(null);

  const load = useCallback(async () => {
    try {
      const res = await bookingApi.mine({ limit: 50 });
      setBookings(res.items);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const pay = async (booking) => {
    try {
      await paymentApi.create({ booking: booking._id, amount: booking.totalFare, method: 'upi' });
      toast.success('Payment received');
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const cancel = async () => {
    try {
      const done = await bookingApi.cancel(target._id);
      toast.success(`Cancelled. Refund: ${formatCurrency(done.refundAmount)}`);
      await load();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setTarget(null);
    }
  };

  if (loading) return <Spinner label="Loading your bookings" />;

  return (
    <section>
      <header className="page-head"><h1>My bookings</h1></header>
      {error && <Alert type="error">{error}</Alert>}
      {bookings.length === 0 ? (
        <EmptyState
          title="No tickets yet"
          message="Your confirmed and past trips will show up here."
          action={<Link className="btn btn-primary" to="/search">Find a bus</Link>}
        />
      ) : (
        bookings.map((b) => {
          const departs = b.schedule?.departureTime;
          const upcoming = departs && new Date(departs) > new Date();
          return (
            <article key={b._id} className="booking-card">
              <div>
                <div className="booking-code">{b.bookingCode} <Badge value={b.status} /></div>
                <p style={{ margin: 0 }}>{b.schedule?.route?.name} - {formatDateTime(departs)}</p>
                <p className="muted" style={{ margin: 0 }}>
                  {b.passenger?.name} - seats {b.seatNumbers.join(', ')} - {formatCurrency(b.totalFare)}
                  {b.status === 'cancelled' && ` - refunded ${formatCurrency(b.refundAmount)}`}
                </p>
              </div>
              <div className="booking-actions">
                {b.status === 'pending' && <Button size="sm" onClick={() => pay(b)}>Pay now</Button>}
                {b.status !== 'cancelled' && upcoming && (
                  <Button size="sm" variant="danger" onClick={() => setTarget(b)}>Cancel</Button>
                )}
              </div>
            </article>
          );
        })
      )}
      <ConfirmDialog
        open={Boolean(target)}
        title="Cancel this ticket"
        message="Your refund depends on how close the departure is. Seats go back on sale immediately."
        confirmLabel="Cancel ticket"
        onConfirm={cancel}
        onCancel={() => setTarget(null)}
      />
    </section>
  );
}
