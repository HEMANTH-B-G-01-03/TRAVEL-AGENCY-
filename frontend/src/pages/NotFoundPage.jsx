import { Link } from 'react-router-dom';
import EmptyState from '../components/common/EmptyState';

export default function NotFoundPage() {
  return (
    <EmptyState
      title="This stop is not on the route"
      message="The page you asked for does not exist or has moved."
      action={<Link className="btn btn-primary" to="/">Back to home</Link>}
    />
  );
}
