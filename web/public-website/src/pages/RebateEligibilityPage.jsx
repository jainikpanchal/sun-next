import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { appConfig, ROUTES } from '../../../shared-ui/config/app.config.js';
import { getPublicPages } from '../../../shared-ui/services/public.service.js';
import { Button } from '../../../shared-ui/components/Button.jsx';

const PAGE_SLUG = 'rebate-eligibility';
const PAGE_LABEL = 'Rebate & Eligibility';
const DEFAULT_SUMMARY =
  'General rebate and eligibility information. Refer to official government program guidelines for current requirements.';

const SERVICE_LINKS = [
  { label: 'Solar Panels', to: ROUTES.SOLAR_PANELS },
  { label: 'Solar Batteries', to: ROUTES.SOLAR_BATTERIES },
  { label: 'Smart Air-Conditioning', to: ROUTES.AIR_CONDITIONING },
  { label: 'Hot Water', to: ROUTES.HOT_WATER },
  { label: 'LED', to: ROUTES.LED },
];

export function RebateEligibilityPage() {
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = `${PAGE_LABEL} — ${appConfig.appName}`;
    let active = true;

    const loadPage = async () => {
      setLoading(true);
      setError('');

      try {
        const pages = await getPublicPages({ slug: PAGE_SLUG });
        if (!active) {
          return;
        }
        setPage(pages[0] || null);
      } catch (err) {
        if (active) {
          setError(err.message || 'Unable to load page content right now.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadPage();
    return () => {
      active = false;
    };
  }, []);

  const title = page?.title || PAGE_LABEL;
  const summary = page?.summary || DEFAULT_SUMMARY;
  const sections = Array.isArray(page?.sections) ? page.sections : [];

  return (
    <div className="service-page container">
      <section className="service-hero" aria-labelledby="rebates-heading">
        <span className="hero-badge">
          <span className="hero-badge-dot" aria-hidden="true" />
          Rebates
        </span>
        <h1 id="rebates-heading" className="service-title">
          {title}
        </h1>
        <p className="service-summary">{summary}</p>
        <div className="service-actions">
          <Link to={ROUTES.SOLAR_PANELS}>
            <Button variant="primary">Explore Services</Button>
          </Link>
          <Link to={ROUTES.HOME}>
            <Button variant="secondary">Back to Home</Button>
          </Link>
        </div>
      </section>

      {loading ? (
        <div className="state-box" role="status" aria-live="polite">
          Loading {PAGE_LABEL} information...
        </div>
      ) : error ? (
        <div className="state-box is-error" role="alert">
          {error}
        </div>
      ) : !page ? (
        <section className="service-card" aria-live="polite">
          <h2 className="service-card-title">Rebate Details Coming Soon</h2>
          <p className="service-card-text">
            Published rebate and eligibility details are not available yet. For current program
            rules and amounts, please consult the relevant official government authority.
          </p>
        </section>
      ) : (
        <div className="service-sections">
          {page.content ? (
            <section className="service-card">
              <p className="service-card-text">{page.content}</p>
            </section>
          ) : null}

          {sections.map((section, index) => (
            <section key={section.heading || index} className="service-card">
              {section.heading ? (
                <h2 className="service-card-title">{section.heading}</h2>
              ) : null}
              {section.body ? <p className="service-card-text">{section.body}</p> : null}
              {Array.isArray(section.items) && section.items.length > 0 ? (
                <ul className="service-list">
                  {section.items.map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      )}

      <nav className="service-related" aria-label="Browse services">
        <h2 className="service-related-title">Browse Services</h2>
        <div className="service-related-links">
          {SERVICE_LINKS.map((item) => (
            <Link key={item.to} to={item.to} className="service-related-link">
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
