import { AppError } from '../utils/apiResponse.js';

const VALID_SOURCES = new Set(['body', 'params', 'query']);

/**
 * Creates Express middleware that runs a validator against req[source]
 * ('body' | 'params' | 'query'), stores normalized output on req.validated[source],
 * and forwards validation errors to centralized error handling.
 */
export const validateRequest = (validator, source = 'body') => {
  if (typeof validator !== 'function') {
    throw new TypeError('validateRequest requires a validator function.');
  }
  if (!VALID_SOURCES.has(source)) {
    throw new TypeError(`Invalid validation source "${source}". Expected body, params, or query.`);
  }

  return (req, res, next) => {
    try {
      const validated = validator(req[source], req);
      req.validated = {
        ...(req.validated || {}),
        [source]: validated,
      };
      return next();
    } catch (err) {
      if (err instanceof AppError) {
        return next(err);
      }
      return next(new AppError(err?.message || 'Validation failed', 400));
    }
  };
};

export const validateBody = (validator) => validateRequest(validator, 'body');
export const validateParams = (validator) => validateRequest(validator, 'params');
export const validateQuery = (validator) => validateRequest(validator, 'query');
