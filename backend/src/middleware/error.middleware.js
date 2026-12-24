import { appConfig } from '../config/app.config.js';
import { AppError, sendError } from '../utils/apiResponse.js';

/**
 * Redacts sensitive connection URIs from error logs.
 */
const sanitizeLogMessage = (message) =>
  String(message || 'Unknown error').replace(
    /mongodb(?:\+srv)?:\/\/[^\s'"]+/gi,
    '[REDACTED_MONGODB_URI]'
  );

/**
 * Normalizes Mongoose, JSON parser, and unexpected errors into safe AppError instances.
 */
const normalizeError = (err) => {
  if (err instanceof AppError) {
    return err;
  }

  // Mongoose schema validation error
  if (err?.name === 'ValidationError') {
    const messages = Object.values(err.errors || {}).map((e) => e.message);
    return new AppError(messages[0] || 'Validation failed', 400);
  }

  // MongoDB duplicate key error (E11000)
  if (err?.code === 11000) {
    const duplicateField = Object.keys(err.keyPattern || err.keyValue || {})[0];
    const message =
      duplicateField === 'email'
        ? 'Email is already registered'
        : duplicateField
          ? `${duplicateField} already exists`
          : 'Duplicate record already exists';
    return new AppError(message, 409);
  }

  // Invalid MongoDB ObjectId / CastError
  if (err?.name === 'CastError') {
    return new AppError('Invalid identifier format', 400);
  }

  // Malformed JSON request body
  if (err?.type === 'entity.parse.failed' || (err instanceof SyntaxError && err.status === 400)) {
    return new AppError('Invalid JSON payload', 400);
  }

  const statusCode = Number(err?.statusCode || err?.status) || 500;
  const message = statusCode >= 500 ? 'Internal server error' : err?.message || 'Request failed';
  return new AppError(message, statusCode);
};

/**
 * Handles unknown /api routes with a consistent JSON 404 response.
 */
export const apiNotFoundHandler = (req, res) => {
  return sendError(res, {
    statusCode: 404,
    message: `API route not found: ${req.method} ${req.originalUrl}`,
  });
};

/**
 * Final fallback for unmatched non-API routes (missing static assets,
 * unsupported HTTP methods, etc.). Never serves index.html.
 */
export const notFoundHandler = (req, res) => {
  if (req.path.startsWith('/api')) {
    return apiNotFoundHandler(req, res);
  }

  return res.status(404).type('text/plain').send('Not Found');
};

/**
 * Global Express error-handling middleware returning consistent, safe responses.
 */
// eslint-disable-next-line no-unused-vars
export const globalErrorHandler = (err, req, res, next) => {
  const normalized = normalizeError(err);
  const isServerError = normalized.statusCode >= 500;

  if (isServerError) {
    if (appConfig.nodeEnv === 'production') {
      console.error('Server error:', sanitizeLogMessage(err?.message));
    } else {
      console.error('Server error:', sanitizeLogMessage(err?.stack || err?.message));
    }
  }

  const message = isServerError ? 'Internal server error' : normalized.message;

  if (req.path.startsWith('/api')) {
    return sendError(res, {
      statusCode: normalized.statusCode,
      message,
      errors: isServerError ? undefined : normalized.errors,
    });
  }

  return res.status(normalized.statusCode).type('text/plain').send(message);
};
