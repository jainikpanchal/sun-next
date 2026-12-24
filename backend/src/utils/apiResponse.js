/**
 * Custom error class carrying an HTTP status code for centralized error handling.
 */
export class AppError extends Error {
  constructor(message, statusCode = 500, errors = undefined) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.errors = errors;
  }
}

/**
 * Wraps an async Express route/controller handler and forwards rejections to next().
 */
export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

/**
 * Sends a standardized JSON success response while allowing extra top-level
 * fields (e.g., user, database) for backward compatibility.
 */
export const sendSuccess = (res, { statusCode = 200, message, data, extra } = {}) => {
  const payload = {
    success: true,
  };

  if (message !== undefined) {
    payload.message = message;
  }

  if (data !== undefined) {
    payload.data = data;
  }

  if (extra && typeof extra === 'object') {
    Object.assign(payload, extra);
  }

  return res.status(statusCode).json(payload);
};

/**
 * Sends a standardized JSON error response.
 */
export const sendError = (res, { statusCode = 500, message = 'Internal server error', errors } = {}) => {
  const payload = {
    success: false,
    message,
  };

  if (errors !== undefined) {
    payload.errors = errors;
  }

  return res.status(statusCode).json(payload);
};
