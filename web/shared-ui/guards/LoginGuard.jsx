import { Navigate } from 'react-router-dom';
import { DEFAULT_REDIRECTS } from '../config/app.config.js';
import { useAuth } from '../hooks/useAuth.js';

/**
 * Protects routes that require an authenticated user.
 * Waits for initial HttpOnly cookie session restoration before redirecting.
 */
export function LoginGuard({ children }) {
  const { isAuthenticated, initialized } = useAuth();

  if (!initialized) {
    return (
      <section className="dashboard-page" aria-live="polite">
        <div className="dashboard-container">
          <div className="state-box">Checking authentication...</div>
        </div>
      </section>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={DEFAULT_REDIRECTS.UNAUTHENTICATED} replace />;
  }

  return children;
}

/**
 * Redirects already-authenticated users away from guest-only pages (/login, /register).
 */
export function GuestGuard({ children }) {
  const { isAuthenticated, initialized } = useAuth();

  if (!initialized) {
    return (
      <section className="auth-page" aria-live="polite">
        <div className="state-box">Loading...</div>
      </section>
    );
  }

  if (isAuthenticated) {
    return <Navigate to={DEFAULT_REDIRECTS.AUTHENTICATED_GUEST} replace />;
  }

  return children;
}

export const ProtectedRoute = LoginGuard;
export const GuestRoute = GuestGuard;
