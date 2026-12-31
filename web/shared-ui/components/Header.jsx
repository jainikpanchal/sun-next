import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { appConfig, DEFAULT_REDIRECTS, ROUTES } from '../config/app.config.js';
import { useAuth } from '../hooks/useAuth.js';

const SERVICE_NAV_ITEMS = [
  { label: 'Solar Panels', to: ROUTES.SOLAR_PANELS },
  { label: 'Solar Batteries', to: ROUTES.SOLAR_BATTERIES },
  { label: 'Smart Air-Conditioning', to: ROUTES.AIR_CONDITIONING },
  { label: 'Hot Water', to: ROUTES.HOT_WATER },
  { label: 'LED', to: ROUTES.LED },
];

export function Header({ brand = appConfig.appName }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { user, isAuthenticated, logoutUser } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const isServiceRouteActive = SERVICE_NAV_ITEMS.some((item) => pathname === item.to);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (servicesOpen) {
          setServicesOpen(false);
        }
        if (menuOpen) {
          setMenuOpen(false);
        }
      }
    };

    const handleClickOutside = (event) => {
      if (servicesOpen && dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setServicesOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpen, servicesOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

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

            <li ref={dropdownRef} className={`sun-nav-dropdown${servicesOpen ? ' is-open' : ''}`}>
              <button
                type="button"
                className={`sun-nav-link sun-nav-dropdown-toggle${isServiceRouteActive ? ' is-active' : ''}`}
                aria-expanded={servicesOpen}
                aria-controls="services-submenu"
                onClick={() => setServicesOpen((prev) => !prev)}
              >
                Services
                <span className="sun-nav-caret" aria-hidden="true">
                  &#9662;
                </span>
              </button>
              <ul id="services-submenu" className="sun-nav-submenu" aria-label="Services">
                {SERVICE_NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <NavLink to={item.to} className={navClass} onClick={closeMenu}>
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </li>

            <li>
              <NavLink to={ROUTES.REBATES} className={navClass} onClick={closeMenu}>
                Rebates
              </NavLink>
            </li>

            <li>
              <NavLink to={ROUTES.CHECK_ELIGIBILITY} className={navClass} onClick={closeMenu}>
                Check Eligibility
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
