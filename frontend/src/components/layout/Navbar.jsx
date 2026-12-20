import { Link, useNavigate } from 'react-router-dom';
import Button from '../common/Button';
import { useAuth } from '../../hooks/useAuth';

export default function Navbar({ onMenu }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <button type="button" className="menu-btn" aria-label="Toggle navigation" onClick={onMenu}>
        <span /><span /><span />
      </button>
      <Link to="/" className="brand">
        <span className="brand-mark" aria-hidden="true" />
        BusGo
      </Link>
      <div className="navbar-user">
        {user && (
          <>
            <span className="navbar-name">{user.name}<small>{user.role}</small></span>
            <Button variant="invert" size="sm" onClick={handleLogout}>Sign out</Button>
          </>
        )}
      </div>
    </header>
  );
}
