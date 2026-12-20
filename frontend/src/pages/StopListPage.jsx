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
import { useStops } from '../hooks/useStops';
import { stopColumns } from '../config/stopFields';

export default function StopListPage() {
  const { items, meta, loading, error, search, setSearch, setPage, remove } = useStops();
  const { isStaff, isAdmin } = useAuth();
  const toast = useToast();
  const [target, setTarget] = useState(null);

  const confirmDelete = async () => {
    try {
      await remove(target._id);
      toast.success('Stop deleted');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setTarget(null);
    }
  };

  const actions = (row) => (
    <>
      {isStaff && (
        <Link className="btn btn-ghost btn-sm" to={`/stops/${row._id}/edit`}>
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
          <h1>Stops</h1>
          <p className="muted">Boarding and drop points across cities.</p>
        </div>
        {isStaff && (
          <Link className="btn btn-primary" to="/stops/new">
            New stop
          </Link>
        )}
      </header>

      <SearchBar value={search} onChange={setSearch} placeholder="Search name, city, landmark" />

      {error && <Alert type="error">{error}</Alert>}

      {loading ? (
        <Spinner label="Loading stops" />
      ) : items.length === 0 ? (
        <EmptyState
          title="No stops found"
          message="Try a different search, or add a new stop."
          action={isStaff && <Link className="btn btn-primary" to="/stops/new">New stop</Link>}
        />
      ) : (
        <>
          <Table columns={stopColumns} rows={items} actions={actions} />
          <Pagination meta={meta} onPageChange={setPage} />
        </>
      )}

      <ConfirmDialog
        open={Boolean(target)}
        title="Delete stop"
        message="This cannot be undone."
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setTarget(null)}
      />
    </section>
  );
}
