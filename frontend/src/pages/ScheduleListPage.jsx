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
import { useSchedules } from '../hooks/useSchedules';
import { scheduleColumns } from '../config/scheduleFields';

export default function ScheduleListPage() {
  const { items, meta, loading, error, search, setSearch, setPage, remove } = useSchedules();
  const { isStaff, isAdmin } = useAuth();
  const toast = useToast();
  const [target, setTarget] = useState(null);

  const confirmDelete = async () => {
    try {
      await remove(target._id);
      toast.success('Schedule deleted');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setTarget(null);
    }
  };

  const actions = (row) => (
    <>
      {isStaff && (
        <Link className="btn btn-ghost btn-sm" to={`/schedules/${row._id}/edit`}>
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
          <h1>Schedules</h1>
          <p className="muted">Departures with bus, driver and fare attached.</p>
        </div>
        {isStaff && (
          <Link className="btn btn-primary" to="/schedules/new">
            New schedule
          </Link>
        )}
      </header>


      {error && <Alert type="error">{error}</Alert>}

      {loading ? (
        <Spinner label="Loading schedules" />
      ) : items.length === 0 ? (
        <EmptyState
          title="No schedules found"
          message="Try a different search, or add a new schedule."
          action={isStaff && <Link className="btn btn-primary" to="/schedules/new">New schedule</Link>}
        />
      ) : (
        <>
          <Table columns={scheduleColumns} rows={items} actions={actions} />
          <Pagination meta={meta} onPageChange={setPage} />
        </>
      )}

      <ConfirmDialog
        open={Boolean(target)}
        title="Delete schedule"
        message="This cannot be undone."
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setTarget(null)}
      />
    </section>
  );
}
