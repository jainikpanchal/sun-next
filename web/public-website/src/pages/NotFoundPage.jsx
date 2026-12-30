import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { appConfig, ROUTES } from '../../../shared-ui/config/app.config.js';
import { Button } from '../../../shared-ui/components/Button.jsx';

export function NotFoundPage() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = `404 — Page Not Found | ${appConfig.appName}`;
  }, []);

  return (
    <section className="not-found-page" aria-labelledby="not-found-heading">
      <div className="not-found-card">
        <p className="not-found-code" aria-hidden="true">
          404
        </p>
        <h1 id="not-found-heading" className="not-found-title">
          Page Not Found
        </h1>
        <p className="not-found-description">Sorry, the page you are looking for does not exist.</p>
        {pathname ? (
          <p id="missing-path" className="not-found-path">
            {pathname}
          </p>
        ) : null}
        <Link to={ROUTES.HOME}>
          <Button variant="primary">Back to Home</Button>
        </Link>
      </div>
    </section>
  );
}
