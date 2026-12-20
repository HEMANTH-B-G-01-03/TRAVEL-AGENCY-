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
import { useFeedback } from '../hooks/useFeedback';
import { feedbackColumns } from '../config/feedbackFields';

export default function FeedbackListPage() {
  const { items, meta, loading, error, search, setSearch, setPage, remove } = useFeedback();
  const { isStaff, isAdmin } = useAuth();
  const toast = useToast();
  const [target, setTarget] = useState(null);

  const confirmDelete = async () => {
    try {
      await remove(target._id);
      toast.success('Feedback deleted');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setTarget(null);
    }
  };

  const actions = (row) => (
    <>
      {isStaff && (
        <Link className="btn btn-ghost btn-sm" to={`/feedback/${row._id}/edit`}>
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
          <h1>Feedback</h1>
          <p className="muted">What riders said after their trip.</p>
        </div>
        {isStaff && (
          <Link className="btn btn-primary" to="/feedback/new">
            New feedback
          </Link>
        )}
      </header>

      <SearchBar value={search} onChange={setSearch} placeholder="Search comment" />

      {error && <Alert type="error">{error}</Alert>}

      {loading ? (
        <Spinner label="Loading feedback" />
      ) : items.length === 0 ? (
        <EmptyState
          title="No feedback found"
          message="Try a different search, or add a new feedback."
          action={isStaff && <Link className="btn btn-primary" to="/feedback/new">New feedback</Link>}
        />
      ) : (
        <>
          <Table columns={feedbackColumns} rows={items} actions={actions} />
          <Pagination meta={meta} onPageChange={setPage} />
        </>
      )}

      <ConfirmDialog
        open={Boolean(target)}
        title="Delete feedback"
        message="This cannot be undone."
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setTarget(null)}
      />
    </section>
  );
}
