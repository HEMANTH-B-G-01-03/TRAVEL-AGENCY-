import { useState } from 'react';
import { Link } from 'react-router-dom';
import Alert from '../components/common/Alert';
import Button from '../components/common/Button';
import ConfirmDialog from '../components/common/ConfirmDialog';
import EmptyState from '../components/common/EmptyState';
import Pagination from '../components/common/Pagination';
import SearchBar from '../components/common/SearchBar';
import Spinner from '../components/common/Spinner';
import Table from '../components/common/Table';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../hooks/useAuth';
import { usePayments } from '../hooks/usePayments';
import { paymentColumns } from '../config/paymentFields';

export default function PaymentListPage() {
  const { items, meta, loading, error, search, setSearch, setPage, remove } = usePayments();
  const { isStaff, isAdmin } = useAuth();
  const toast = useToast();
  const [target, setTarget] = useState(null);

  const confirmDelete = async () => {
    try {
      await remove(target._id);
      toast.success('Payment deleted');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setTarget(null);
    }
  };

  const actions = (row) => (
    <>
      {isStaff && (
        <Link className="btn btn-ghost btn-sm" to={`/payments/${row._id}/edit`}>
          Edit
        </Link>
      )}
      {isAdmin && (
        <Button variant="danger" size="sm" onClick={() => setTarget(row)}>
          Delete
        </Button>
      )}
    </>
  );

  return (
    <section>
      <header className="page-head">
        <div>
          <h1>Payments</h1>
          <p className="muted">Money collected against bookings.</p>
        </div>
        {isStaff && (
          <Link className="btn btn-primary" to="/payments/new">
            New payment
          </Link>
        )}
      </header>

      <SearchBar value={search} onChange={setSearch} placeholder="Search transaction id" />

      {error && <Alert type="error">{error}</Alert>}

      {loading ? (
        <Spinner label="Loading payments" />
      ) : items.length === 0 ? (
        <EmptyState
          title="No payments found"
          message="Try a different search, or add a new payment."
          action={isStaff && <Link className="btn btn-primary" to="/payments/new">New payment</Link>}
        />
      ) : (
        <>
          <Table columns={paymentColumns} rows={items} actions={actions} />
          <Pagination meta={meta} onPageChange={setPage} />
        </>
      )}

      <ConfirmDialog
        open={Boolean(target)}
        title="Delete payment"
        message="This cannot be undone."
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setTarget(null)}
      />
    </section>
  );
}
