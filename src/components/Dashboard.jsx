import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MODULES } from '../utils/modules';

export default function Dashboard({ role }) {
  const { user } = useAuth();
  return (
    <div className="shell">
      <aside>
        <p className="who">{user.name || user.college}<small>{role === 'student' ? user.rollNumber : `Code ${user.code}`}</small></p>
        <nav aria-label="Modules">
          <NavLink end to={`/${role}`}>Overview</NavLink>
          {MODULES[role].map(([path, label]) => <NavLink key={path} to={`/${role}/${path}`}>{label}</NavLink>)}
        </nav>
      </aside>
      <section className="content"><Outlet /></section>
    </div>
  );
}
