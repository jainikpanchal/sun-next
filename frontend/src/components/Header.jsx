import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { appConfig, DEFAULT_REDIRECTS, ROUTES } from '../config/app.config.js';
import { useAuth } from '../hooks/useAuth.js';

export function Header({ brand = appConfig.appName }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, isAuthenticated, logoutUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = async () => {
    closeMenu();
    await logoutUser();
    navigate(DEFAULT_REDIRECTS.AFTER_LOGOUT);
  };

  const navClass = ({ isActive }) => `sun-nav-link${isActive ? ' is-active' : ''}`;

  return (
    <header className="sun-header">
      <div className="sun-header-inner">
        <Link to={ROUTES.HOME} className="sun-brand" aria-label={`${brand} home`} onClick={closeMenu}>
          <span className="sun-brand-mark" aria-hidden="true" />
          <span>{brand}</span>
        </Link>

        <button
          type="button"
          className="sun-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="sun-hamburger" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>

        <nav id="primary-nav" aria-label="Primary navigation" className={`sun-nav${menuOpen ? ' is-open' : ''}`}>
          <ul className="sun-nav-list">
            <li>
              <NavLink to={ROUTES.HOME} end className={navClass} onClick={closeMenu}>
                Home
              </NavLink>
            </li>

            {isAuthenticated ? (
              <>
                <li>
                  <NavLink to={ROUTES.DASHBOARD} className={navClass} onClick={closeMenu}>
                    Dashboard
                  </NavLink>
                </li>
                <li>
                  <span className="sun-user-greeting" id="header-user-name">
                    {user?.name || user?.email || 'Account'}
                  </span>
                </li>
                <li>
                  <button
                    type="button"
                    id="header-logout-btn"
                    className="sun-logout-btn"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <NavLink to={ROUTES.LOGIN} className={navClass} onClick={closeMenu}>
                    Login
                  </NavLink>
                </li>
                <li>
                  <NavLink to={ROUTES.REGISTER} className={navClass} onClick={closeMenu}>
                    Register
                  </NavLink>
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}
