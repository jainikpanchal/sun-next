import { isDatabaseConnected } from '../config/database.js';
import User from '../models/user.model.js';
import { AppError } from '../utils/apiResponse.js';
import { AUTH_COOKIE_NAME, parseCookieHeader } from '../utils/cookies.js';
import { verifyToken } from '../utils/jwt.js';

/**
 * Extracts a JWT from the HttpOnly authentication cookie first, falling back
 * to an Authorization: Bearer <token> header for API clients/tests.
 */
const extractToken = (req) => {
  const cookies = parseCookieHeader(req.headers.cookie);
  if (cookies[AUTH_COOKIE_NAME]) {
    return cookies[AUTH_COOKIE_NAME];
  }

  const authHeader = req.headers.authorization;
  if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    const bearerToken = authHeader.slice(7).trim();
    if (bearerToken) {
      return bearerToken;
    }
  }

  return '';
};

/**
 * Verifies the JWT from the HttpOnly cookie (or Bearer header) and attaches
 * safe user information ({ id, name, email }) to req.user.
 */
export const authenticateUser = async (req, res, next) => {
  try {
    const token = extractToken(req);
    if (!token) {
      throw new AppError('Authentication token is required', 401);
    }

    const decoded = verifyToken(token);
    const userId = decoded?.id || decoded?.sub;

    if (!userId) {
      throw new AppError('Invalid or expired token', 401);
    }

    if (!isDatabaseConnected()) {
      throw new AppError('Database service is unavailable', 503);
    }

    const user = await User.findById(userId).select('name email').lean();
    if (!user) {
      throw new AppError('User not found', 401);
    }

    req.user = {
      id: String(user._id),
      name: user.name,
      email: user.email,
    };

    return next();
  } catch (err) {
    if (err?.name === 'CastError') {
      return next(new AppError('Invalid or expired token', 401));
    }
    return next(err);
  }
};
