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
import { useMaintenance } from '../hooks/useMaintenance';
import { maintenanceColumns } from '../config/maintenanceFields';

export default function MaintenanceListPage() {
  const { items, meta, loading, error, search, setSearch, setPage, remove } = useMaintenance();
  const { isStaff, isAdmin } = useAuth();
  const toast = useToast();
  const [target, setTarget] = useState(null);

  const confirmDelete = async () => {
    try {
      await remove(target._id);
      toast.success('Maintenance record deleted');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setTarget(null);
    }
  };

  const actions = (row) => (
    <>
      {isStaff && (
        <Link className="btn btn-ghost btn-sm" to={`/maintenance/${row._id}/edit`}>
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
          <h1>Maintenance</h1>
          <p className="muted">Service history and upcoming workshop visits.</p>
        </div>
        {isStaff && (
          <Link className="btn btn-primary" to="/maintenance/new">
            New maintenance record
          </Link>
        )}
      </header>

      <SearchBar value={search} onChange={setSearch} placeholder="Search description" />

      {error && <Alert type="error">{error}</Alert>}

      {loading ? (
        <Spinner label="Loading maintenance" />
      ) : items.length === 0 ? (
        <EmptyState
          title="No maintenance found"
          message="Try a different search, or add a new maintenance record."
          action={isStaff && <Link className="btn btn-primary" to="/maintenance/new">New maintenance record</Link>}
        />
      ) : (
        <>
          <Table columns={maintenanceColumns} rows={items} actions={actions} />
          <Pagination meta={meta} onPageChange={setPage} />
        </>
      )}

      <ConfirmDialog
        open={Boolean(target)}
        title="Delete maintenance record"
        message="This cannot be undone."
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setTarget(null)}
      />
    </section>
  );
}
