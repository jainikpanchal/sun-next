import { appConfig } from '../config/app.config.js';

export const AUTH_COOKIE_NAME = 'sun_next_token';
const ONE_HOUR_MS = 60 * 60 * 1000;

/**
 * Returns cookie attributes for setting the HttpOnly authentication JWT.
 */
export const getAuthCookieOptions = () => ({
  httpOnly: true,
  sameSite: 'lax',
  secure: appConfig.nodeEnv === 'production',
  path: '/',
  maxAge: ONE_HOUR_MS,
});

/**
 * Returns matching cookie attributes for clearing the authentication cookie.
 */
export const getClearAuthCookieOptions = () => ({
  httpOnly: true,
  sameSite: 'lax',
  secure: appConfig.nodeEnv === 'production',
  path: '/',
});

/**
 * Parses a raw HTTP Cookie header string into a key-value map.
 */
export const parseCookieHeader = (cookieHeader) => {
  const cookies = {};
  if (typeof cookieHeader !== 'string' || !cookieHeader.trim()) {
    return cookies;
  }

  cookieHeader.split(';').forEach((part) => {
    const eqIndex = part.indexOf('=');
    if (eqIndex <= 0) {
      return;
    }
    const key = part.slice(0, eqIndex).trim();
    const rawValue = part.slice(eqIndex + 1).trim();
    if (!key) {
      return;
    }
    try {
      cookies[key] = decodeURIComponent(rawValue);
    } catch {
      cookies[key] = rawValue;
    }
  });

  return cookies;
};
