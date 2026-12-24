import { appConfig } from '../config/app.config.js';
import { AppError } from '../utils/apiResponse.js';

const STATE_CHANGING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

const getAllowedOrigins = (req) => {
  const origins = new Set([
    `http://localhost:${appConfig.port}`,
    `http://127.0.0.1:${appConfig.port}`,
  ]);

  const host = req.get('host');
  if (host) {
    origins.add(`${req.protocol}://${host}`);
  }

  return origins;
};

/**
 * Validates Origin / Referer headers on state-changing API requests to defend
 * against Cross-Site Request Forgery (CSRF) when using HttpOnly cookies.
 */
export const csrfOriginCheck = (req, res, next) => {
  if (!STATE_CHANGING_METHODS.has(req.method)) {
    return next();
  }

  const secFetchSite = req.headers['sec-fetch-site'];
  if (secFetchSite === 'cross-site') {
    return next(new AppError('Forbidden: cross-site request rejected', 403));
  }

  const allowedOrigins = getAllowedOrigins(req);
  const origin = req.headers.origin;

  if (origin) {
    if (!allowedOrigins.has(origin)) {
      return next(new AppError('Forbidden: invalid request origin', 403));
    }
    return next();
  }

  const referer = req.headers.referer;
  if (referer) {
    try {
      const refererOrigin = new URL(referer).origin;
      if (!allowedOrigins.has(refererOrigin)) {
        return next(new AppError('Forbidden: invalid request referer', 403));
      }
    } catch {
      return next(new AppError('Forbidden: invalid request referer', 403));
    }
  }

  return next();
};
