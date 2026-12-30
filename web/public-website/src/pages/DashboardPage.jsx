import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { appConfig, DEFAULT_REDIRECTS } from '../../../shared-ui/config/app.config.js';
import { verifyJwtSession } from '../../../shared-ui/services/jwt.service.js';
import { useAuth } from '../../../shared-ui/hooks/useAuth.js';

export function DashboardPage() {
  const { user, setUser, clearUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    document.title = `Dashboard — ${appConfig.appName}`;
    let active = true;

    const loadUser = async () => {
      setLoading(true);
      setErrorMessage('');

      try {
        const result = await verifyJwtSession();
        if (!active) {
          return;
        }

        if (!result.authenticated || !result.user) {
          clearUser();
          navigate(DEFAULT_REDIRECTS.UNAUTHENTICATED, { replace: true });
          return;
        }

        setUser(result.user);
      } catch {
        if (active) {
          setErrorMessage('Unable to load your account information right now. Please try again.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadUser();
    return () => {
      active = false;
    };
  }, [clearUser, navigate, setUser]);

  const displayName = user?.name || user?.email || 'User';

  return (
    <section className="dashboard-page" aria-labelledby="dashboard-welcome">
      <div className="dashboard-container">
        {loading ? (
          <div id="dashboard-loading" className="state-box" role="status" aria-live="polite">
            Loading account information...
          </div>
        ) : errorMessage ? (
          <div id="dashboard-error" className="state-box is-error" role="alert">
            {errorMessage}
          </div>
        ) : (
          <div id="dashboard-content" className="dashboard-content">
            <div className="welcome-banner">
              <h1 id="dashboard-welcome" className="welcome-title">
                Welcome, {displayName}!
              </h1>
              <p className="welcome-subtitle">You are signed in to your {appConfig.appName} account.</p>
            </div>

            <article className="account-card" aria-labelledby="account-info-heading">
              <h2 id="account-info-heading" className="card-title">
                Account Information
              </h2>
              <div className="info-list">
                <div className="info-row">
                  <span className="info-label">Name</span>
                  <span id="dashboard-name" className="info-value">
                    {user?.name || ''}
                  </span>
                </div>
                <div className="info-row">
                  <span className="info-label">Email</span>
                  <span id="dashboard-email" className="info-value">
                    {user?.email || ''}
                  </span>
                </div>
                <div className="info-row">
                  <span className="info-label">Status</span>
                  <span className="status-badge">
                    <span className="status-dot" aria-hidden="true" />
                    Authenticated
                  </span>
                </div>
              </div>
            </article>
          </div>
        )}
      </div>
    </section>
  );
}
