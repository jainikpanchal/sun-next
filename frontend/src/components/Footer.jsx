import { appConfig } from '../config/app.config.js';

export function Footer({ brand = appConfig.appName, year = new Date().getFullYear(), children }) {
  return (
    <footer className="sun-footer">
      <div className="sun-footer-inner">
        <div className="sun-footer-brand">
          <span className="sun-footer-mark" aria-hidden="true" />
          <span>{brand}</span>
        </div>
        <p className="sun-footer-copy">&copy; {year} {brand}. All rights reserved.</p>
        {children ? <div className="sun-footer-extra">{children}</div> : null}
      </div>
    </footer>
  );
}
