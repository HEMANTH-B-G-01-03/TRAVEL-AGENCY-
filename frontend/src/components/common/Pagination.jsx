import Button from './Button';

export default function Pagination({ meta, onPageChange }) {
  if (!meta || meta.totalPages <= 1) {
    return meta ? <p className="pagination-note muted">{meta.total} total</p> : null;
  }
  return (
    <nav className="pagination" aria-label="Pagination">
      <span className="muted">
        Page {meta.page} of {meta.totalPages} ({meta.total} total)
      </span>
      <div className="pagination-buttons">
        <Button variant="ghost" size="sm" disabled={!meta.hasPrev} onClick={() => onPageChange(meta.page - 1)}>
          Previous
        </Button>
        <Button variant="ghost" size="sm" disabled={!meta.hasNext} onClick={() => onPageChange(meta.page + 1)}>
          Next
        </Button>
      </div>
    </nav>
  );
}
