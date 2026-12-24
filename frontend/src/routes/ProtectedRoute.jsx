import { Navigate } from 'react-router-dom';
import { DEFAULT_REDIRECTS } from '../config/app.config.js';
import { useAuth } from '../hooks/useAuth.js';

/**
 * Protects routes that require an authenticated user.
 * Waits for initial session restoration before redirecting to /login.
 */
export function ProtectedRoute({ children }) {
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
