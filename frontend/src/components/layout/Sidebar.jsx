import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { STAFF_NAV, USER_NAV } from '../../utils/constants';

export default function Sidebar({ open, onNavigate }) {
  const { isStaff } = useAuth();
  const groups = isStaff ? STAFF_NAV : USER_NAV;

  return (
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <nav aria-label="Main">
        {groups.map((group) => (
          <div key={group.heading} className="nav-group">
            <p className="nav-heading">{group.heading}</p>
            <ul className="route-line">
              {group.items.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} end={item.end} onClick={onNavigate}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
