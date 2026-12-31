import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { appConfig, ROUTES } from '../../../shared-ui/config/app.config.js';
import { getPublicPages } from '../../../shared-ui/services/public.service.js';
import { Button } from '../../../shared-ui/components/Button.jsx';

const PAGE_SLUG = 'smart-air-conditioning';
const PAGE_LABEL = 'Smart Air-Conditioning';
const DEFAULT_SUMMARY =
  'Information about energy-efficient smart heating and cooling systems.';

const RELATED_LINKS = [
  { label: 'Solar Panels', to: ROUTES.SOLAR_PANELS },
  { label: 'Solar Batteries', to: ROUTES.SOLAR_BATTERIES },
  { label: 'Hot Water', to: ROUTES.HOT_WATER },
  { label: 'LED', to: ROUTES.LED },
  { label: 'Rebate & Eligibility', to: ROUTES.REBATES },
];

export function SmartAirConditioningPage() {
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
      <section className="service-hero" aria-labelledby="air-conditioning-heading">
        <span className="hero-badge">
          <span className="hero-badge-dot" aria-hidden="true" />
          Services
        </span>
        <h1 id="air-conditioning-heading" className="service-title">
          {title}
        </h1>
        <p className="service-summary">{summary}</p>
        <div className="service-actions">
          <Link to={ROUTES.REBATES}>
            <Button variant="primary">View Rebate &amp; Eligibility</Button>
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
          <h2 className="service-card-title">Content Coming Soon</h2>
          <p className="service-card-text">
            Detailed {PAGE_LABEL} information has not been published yet. Please check back later
            or explore our other services below.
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

      <nav className="service-related" aria-label="Explore other services and rebates">
        <h2 className="service-related-title">Explore Other Services &amp; Rebates</h2>
        <div className="service-related-links">
          {RELATED_LINKS.map((item) => (
            <Link key={item.to} to={item.to} className="service-related-link">
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
