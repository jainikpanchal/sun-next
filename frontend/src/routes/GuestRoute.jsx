import { Navigate } from 'react-router-dom';
import { DEFAULT_REDIRECTS } from '../config/app.config.js';
import { useAuth } from '../hooks/useAuth.js';

/**
 * Redirects already-authenticated users away from guest-only pages (/login, /register).
 */
export function GuestRoute({ children }) {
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
