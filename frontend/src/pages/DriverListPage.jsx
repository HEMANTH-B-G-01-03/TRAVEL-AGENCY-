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
import { useDrivers } from '../hooks/useDrivers';
import { driverColumns } from '../config/driverFields';

export default function DriverListPage() {
  const { items, meta, loading, error, search, setSearch, setPage, remove } = useDrivers();
  const { isStaff, isAdmin } = useAuth();
  const toast = useToast();
  const [target, setTarget] = useState(null);

  const confirmDelete = async () => {
    try {
      await remove(target._id);
      toast.success('Driver deleted');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setTarget(null);
    }
  };

  const actions = (row) => (
    <>
      {isStaff && (
        <Link className="btn btn-ghost btn-sm" to={`/drivers/${row._id}/edit`}>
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
          <h1>Drivers</h1>
          <p className="muted">Licensed drivers and who they are assigned to.</p>
        </div>
        {isStaff && (
          <Link className="btn btn-primary" to="/drivers/new">
            New driver
          </Link>
        )}
      </header>

      <SearchBar value={search} onChange={setSearch} placeholder="Search name, license no., phone" />

      {error && <Alert type="error">{error}</Alert>}

      {loading ? (
        <Spinner label="Loading drivers" />
      ) : items.length === 0 ? (
        <EmptyState
          title="No drivers found"
          message="Try a different search, or add a new driver."
          action={isStaff && <Link className="btn btn-primary" to="/drivers/new">New driver</Link>}
        />
      ) : (
        <>
          <Table columns={driverColumns} rows={items} actions={actions} />
          <Pagination meta={meta} onPageChange={setPage} />
        </>
      )}

      <ConfirmDialog
        open={Boolean(target)}
        title="Delete driver"
        message="This cannot be undone."
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setTarget(null)}
      />
    </section>
  );
}
