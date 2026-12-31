import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { appConfig, ROUTES } from '../../../shared-ui/config/app.config.js';

const SERVICE_CARDS = [
  {
    key: 'solar-panels',
    title: 'Solar Panels',
    description: 'Explore rooftop solar panel systems for homes and businesses.',
    to: ROUTES.SOLAR_PANELS,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>
    ),
  },
  {
    key: 'solar-batteries',
    title: 'Solar Batteries',
    description: 'Discover battery storage options to store and manage solar energy.',
    to: ROUTES.SOLAR_BATTERIES,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="7" width="18" height="10" rx="2" />
        <path d="M22 10v4" />
        <path d="M11 10l-2 2h3l-2 2" />
      </svg>
    ),
  },
  {
    key: 'smart-air-conditioning',
    title: 'Smart Air-Conditioning',
    description: 'View energy-efficient smart heating and cooling solutions.',
    to: ROUTES.AIR_CONDITIONING,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2v20M2 12h20" />
        <path d="m20 16-4-4 4-4M4 8l4 4-4 4M16 4l-4 4-4-4M8 20l4-4 4 4" />
      </svg>
    ),
  },
  {
    key: 'hot-water',
    title: 'Hot Water',
    description: 'Learn about energy-efficient hot water upgrade options.',
    to: ROUTES.HOT_WATER,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
      </svg>
    ),
  },
  {
    key: 'led',
    title: 'LED',
    description: 'Browse energy-saving LED lighting upgrades for your property.',
    to: ROUTES.LED,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 18h6M10 22h4" />
        <path d="M12 2a7 7 0 0 0-4 12.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26A7 7 0 0 0 12 2z" />
      </svg>
    ),
  },
];

export function HomePage() {
  useEffect(() => {
    document.title = appConfig.appName;
  }, []);

  return (
    <div className="home-page">
      <section className="hero container" aria-labelledby="welcome-heading">
        <span className="hero-badge">
          <span className="hero-badge-dot" aria-hidden="true" />
          Solar &amp; Energy Solutions
        </span>
        <h1 id="welcome-heading" className="hero-title">
          Welcome to Sun Next
        </h1>
        <p className="hero-subtitle">Explore Solar &amp; Energy Solutions</p>
        <div className="hero-description">
          <p>
            Sun Next helps homeowners and businesses explore solar panels, solar batteries, smart
            air-conditioning, hot water and LED lighting solutions.
          </p>
          <p>
            Discover available rebate information, learn about energy-efficient solutions and check
            your eligibility through our simple online enquiry form.
          </p>
        </div>
      </section>

      <section className="container" aria-labelledby="services-overview-heading">
        <div className="dashboard-overview-section">
          <div className="dashboard-section-header">
            <h2 id="services-overview-heading" className="dashboard-section-title">
              Services Overview
            </h2>
            <p className="dashboard-section-subtitle">
              Select a service to view full information and available options.
            </p>
          </div>

          <div className="dashboard-services-grid">
            {SERVICE_CARDS.map((service) => (
              <Link
                key={service.key}
                to={service.to}
                className="dashboard-service-card"
              >
                <span className="dashboard-service-icon" aria-hidden="true">
                  {service.icon}
                </span>
                <div className="dashboard-service-body">
                  <h3 className="dashboard-service-title">{service.title}</h3>
                  <p className="dashboard-service-desc">{service.description}</p>
                </div>
                <span className="dashboard-service-cta">
                  View service <span aria-hidden="true">&rarr;</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
