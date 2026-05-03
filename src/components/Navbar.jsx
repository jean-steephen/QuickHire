import { Link, useNavigate, useLocation } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        Quick<span>Hire</span>
      </Link>

      <ul className="navbar-links">
        <li>
          <Link to="/" className={isActive('/') ? 'active' : ''}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/jobs" className={isActive('/jobs') ? 'active' : ''}>
            Browse Jobs
          </Link>
        </li>
      </ul>

      <button className="navbar-cta" onClick={() => navigate('/jobs')}>
        Find a Job →
      </button>
    </nav>
  );
}
