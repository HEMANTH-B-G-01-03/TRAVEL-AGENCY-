import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Alert from '../components/common/Alert';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import Spinner from '../components/common/Spinner';
import { useToast } from '../context/ToastContext';
import { bookingApi } from '../services/bookingApi';
import { passengerApi } from '../services/passengerApi';
import { paymentApi } from '../services/paymentApi';
import { scheduleApi } from '../services/scheduleApi';
import { MAX_SEATS } from '../utils/constants';
import { estimateTotal, formatCurrency } from '../utils/formatCurrency';
import { isPhone } from '../utils/validators';

const chunk = (list, size) => Array.from({ length: Math.ceil(list.length / size) }, (_, i) => list.slice(i * size, i * size + size));

export default function BookTicketPage() {
  const { scheduleId } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const [seatMap, setSeatMap] = useState(null);
  const [selected, setSelected] = useState([]);
  const [passenger, setPassenger] = useState({ name: '', age: '', gender: '', phone: '' });
  const [method, setMethod] = useState('upi');
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    scheduleApi.seats(scheduleId).then(setSeatMap).catch((err) => setError(err.message));
  }, [scheduleId]);

  const rows = useMemo(() => (seatMap ? chunk(seatMap.seats, 4) : []), [seatMap]);
  const total = seatMap ? estimateTotal(seatMap.fare, selected.length) : 0;
  const set = (key) => (value) => setPassenger((p) => ({ ...p, [key]: value }));

  const toggle = (seat) => {
    if (seat.isBooked) return;
    setSelected((current) => {
      if (current.includes(seat.number)) return current.filter((n) => n !== seat.number);
      if (current.length >= MAX_SEATS) {
        toast.info(`You can book up to ${MAX_SEATS} seats at once`);
        return current;
      }
      return [...current, seat.number].sort((a, b) => a - b);
    });
  };

  const submit = async (e) => {
    e.preventDefault();
    if (selected.length === 0) return setError('Pick at least one seat');
    if (passenger.name.trim().length < 2) return setError('Enter the passenger name');
    if (!passenger.age || Number(passenger.age) < 0 || Number(passenger.age) > 120) return setError('Enter a valid age');
    if (!passenger.gender) return setError('Select a gender');
    if (passenger.phone && !isPhone(passenger.phone)) return setError('Enter a valid phone number');

    setBusy(true);
    setError(null);
    let booking = null;
    try {
      const created = await passengerApi.create({
        name: passenger.name.trim(),
        age: Number(passenger.age),
        gender: passenger.gender,
        ...(passenger.phone && { phone: passenger.phone }),
      });
      booking = await bookingApi.create({ schedule: scheduleId, passenger: created._id, seatNumbers: selected });
      await paymentApi.create({ booking: booking._id, amount: booking.totalFare, method });
      toast.success(`Booked. Your code is ${booking.bookingCode}`);
      navigate('/my-bookings');
    } catch (err) {
      if (booking) {
        toast.info('Seats are held. Finish payment from My bookings.');
        navigate('/my-bookings');
      } else {
        setError(err.message);
        scheduleApi.seats(scheduleId).then(setSeatMap).catch(() => {});
      }
    } finally {
      setBusy(false);
    }
    return undefined;
  };

  if (!seatMap && !error) return <Spinner label="Loading seat map" />;

  return (
    <section>
      <header className="page-head"><h1>Choose your seats</h1></header>
      {error && <Alert type="error">{error}</Alert>}
      {seatMap && (
        <div className="book-layout">
          <div className="bus-shell">
            <div className="bus-front">Front of bus</div>
            {rows.map((row, i) => (
              <div className="seat-row" key={i}>
                {row.slice(0, 2).map((seat) => <SeatButton key={seat.number} seat={seat} selected={selected} onToggle={toggle} />)}
                <span aria-hidden="true" />
                {row.slice(2).map((seat) => <SeatButton key={seat.number} seat={seat} selected={selected} onToggle={toggle} />)}
              </div>
            ))}
            <div className="seat-legend">
              <span>Outlined: free</span><span>Yellow: yours</span><span>Struck out: taken</span>
            </div>
          </div>

          <form onSubmit={submit} noValidate>
            <h2>Passenger</h2>
            <div className="form-grid">
              <Input label="Full name" value={passenger.name} onChange={set('name')} required />
              <Input label="Age" type="number" min="0" max="120" value={passenger.age} onChange={set('age')} required />
              <Select label="Gender" options={['male', 'female', 'other']} value={passenger.gender} onChange={set('gender')} required />
              <Input label="Phone" type="tel" value={passenger.phone} onChange={set('phone')} />
              <Select label="Pay with" options={['upi', 'card', 'netbanking', 'cash']} value={method} onChange={setMethod} />
            </div>
            <div className="summary">
              <div><span>Seats</span><span>{selected.length ? selected.join(', ') : 'None yet'}</span></div>
              <div><span>Fare per seat</span><span>{formatCurrency(seatMap.fare)}</span></div>
              <div className="total"><span>Total with tax</span><span>{formatCurrency(total)}</span></div>
            </div>
            <Button type="submit" loading={busy} disabled={selected.length === 0}>
              Pay {selected.length ? formatCurrency(total) : ''} and confirm
            </Button>
          </form>
        </div>
      )}
    </section>
  );
}

function SeatButton({ seat, selected, onToggle }) {
  const isSelected = selected.includes(seat.number);
  const state = seat.isBooked ? 'seat-booked' : isSelected ? 'seat-selected' : '';
  return (
    <button
      type="button"
      className={`seat ${state}`.trim()}
      disabled={seat.isBooked}
      aria-pressed={isSelected}
      aria-label={`Seat ${seat.number}${seat.isBooked ? ', taken' : ''}`}
      onClick={() => onToggle(seat)}
    >
      {seat.number}
    </button>
  );
}
