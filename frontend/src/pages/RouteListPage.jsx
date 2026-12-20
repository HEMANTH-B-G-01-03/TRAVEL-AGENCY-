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
import { useRoutes } from '../hooks/useRoutes';
import { routeColumns } from '../config/routeFields';

export default function RouteListPage() {
  const { items, meta, loading, error, search, setSearch, setPage, remove } = useRoutes();
  const { isStaff, isAdmin } = useAuth();
  const toast = useToast();
  const [target, setTarget] = useState(null);

  const confirmDelete = async () => {
    try {
      await remove(target._id);
      toast.success('Route deleted');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setTarget(null);
    }
  };

  const actions = (row) => (
    <>
      {isStaff && (
        <Link className="btn btn-ghost btn-sm" to={`/routes/${row._id}/edit`}>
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
          <h1>Routes</h1>
          <p className="muted">Corridors you run, with distance, duration and base fare.</p>
        </div>
        {isStaff && (
          <Link className="btn btn-primary" to="/routes/new">
            New route
          </Link>
        )}
      </header>

      <SearchBar value={search} onChange={setSearch} placeholder="Search name, source, destination" />

      {error && <Alert type="error">{error}</Alert>}

      {loading ? (
        <Spinner label="Loading routes" />
      ) : items.length === 0 ? (
        <EmptyState
          title="No routes found"
          message="Try a different search, or add a new route."
          action={isStaff && <Link className="btn btn-primary" to="/routes/new">New route</Link>}
        />
      ) : (
        <>
          <Table columns={routeColumns} rows={items} actions={actions} />
          <Pagination meta={meta} onPageChange={setPage} />
        </>
      )}

      <ConfirmDialog
        open={Boolean(target)}
        title="Delete route"
        message="This cannot be undone."
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setTarget(null)}
      />
    </section>
  );
}
