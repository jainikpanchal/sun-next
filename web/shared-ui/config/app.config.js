/**
 * Centralized frontend application configuration for Sun Next.
 * Update these values to customize the starter template for a new project.
 */

export const ROUTES = Object.freeze({
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  SOLAR_PANELS: '/services/solar-panels',
  SOLAR_BATTERIES: '/services/solar-batteries',
  AIR_CONDITIONING: '/services/air-conditioning',
  HOT_WATER: '/services/hot-water',
  LED: '/services/led',
  REBATES: '/rebates',
  CHECK_ELIGIBILITY: '/check-eligibility',
});

export const DEFAULT_REDIRECTS = Object.freeze({
  AFTER_LOGIN: ROUTES.DASHBOARD,
  AFTER_REGISTER: ROUTES.LOGIN,
  AFTER_LOGOUT: ROUTES.HOME,
  UNAUTHENTICATED: ROUTES.LOGIN,
  AUTHENTICATED_GUEST: ROUTES.DASHBOARD,
});

const detectEnvironment = () => {
  if (typeof window === 'undefined') {
    return 'development';
  }
  const host = window.location.hostname;
  return host === 'localhost' || host === '127.0.0.1' ? 'development' : 'production';
};

export const appConfig = Object.freeze({
  appName: 'Sun Next',
  apiBaseUrl: '/api',
  environment: detectEnvironment(),
  requestCredentials: 'same-origin',
  registerRedirectDelayMs: 700,
  routes: ROUTES,
  redirects: DEFAULT_REDIRECTS,
});
