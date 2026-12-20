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
import { useBuses } from '../hooks/useBuses';
import { busColumns } from '../config/busFields';

export default function BusListPage() {
  const { items, meta, loading, error, search, setSearch, setPage, remove } = useBuses();
  const { isStaff, isAdmin } = useAuth();
  const toast = useToast();
  const [target, setTarget] = useState(null);

  const confirmDelete = async () => {
    try {
      await remove(target._id);
      toast.success('Bus deleted');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setTarget(null);
    }
  };

  const actions = (row) => (
    <>
      {isStaff && (
        <Link className="btn btn-ghost btn-sm" to={`/buses/${row._id}/edit`}>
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
          <h1>Buses</h1>
          <p className="muted">Every coach in the fleet and where it stands.</p>
        </div>
        {isStaff && (
          <Link className="btn btn-primary" to="/buses/new">
            New bus
          </Link>
        )}
      </header>

      <SearchBar value={search} onChange={setSearch} placeholder="Search registration no., model" />

      {error && <Alert type="error">{error}</Alert>}

      {loading ? (
        <Spinner label="Loading buses" />
      ) : items.length === 0 ? (
        <EmptyState
          title="No buses found"
          message="Try a different search, or add a new bus."
          action={isStaff && <Link className="btn btn-primary" to="/buses/new">New bus</Link>}
        />
      ) : (
        <>
          <Table columns={busColumns} rows={items} actions={actions} />
          <Pagination meta={meta} onPageChange={setPage} />
        </>
      )}

      <ConfirmDialog
        open={Boolean(target)}
        title="Delete bus"
        message="This cannot be undone."
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setTarget(null)}
      />
    </section>
  );
}
