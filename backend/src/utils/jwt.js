import jwt from 'jsonwebtoken';
import { appConfig } from '../config/app.config.js';
import { AppError } from './apiResponse.js';

const PLACEHOLDER_SECRET = 'your_long_random_secret_key';

const getJwtSecret = () => {
  const secret = appConfig.jwtSecret;
  if (!secret || secret === PLACEHOLDER_SECRET) {
    throw new AppError('JWT configuration error', 500);
  }
  return secret;
};

/**
 * Generates a signed JWT containing the authenticated user's ID.
 */
export const generateToken = (userId, { expiresIn = appConfig.jwtExpiresIn } = {}) => {
  if (!userId) {
    throw new AppError('User ID is required to generate a token', 500);
  }

  const secret = getJwtSecret();
  const id = String(userId);

  return jwt.sign({ id }, secret, {
    subject: id,
    expiresIn,
  });
};

/**
 * Verifies a JWT signature and expiration and returns the decoded payload.
 */
export const verifyToken = (token) => {
  if (typeof token !== 'string' || !token.trim()) {
    throw new AppError('Invalid or missing token', 401);
  }

  const secret = getJwtSecret();

  try {
    return jwt.verify(token, secret);
  } catch {
    throw new AppError('Invalid or expired token', 401);
  }
};
