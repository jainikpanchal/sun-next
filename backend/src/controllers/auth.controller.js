import { registerAccount, authenticateAccount } from '../services/auth.service.js';
import { asyncHandler, sendSuccess } from '../utils/apiResponse.js';
import {
  AUTH_COOKIE_NAME,
  getAuthCookieOptions,
  getClearAuthCookieOptions,
} from '../utils/cookies.js';

/**
 * Handles POST /api/auth/register using validated input from req.validated.body.
 */
export const registerUser = asyncHandler(async (req, res) => {
  const input = req.validated?.body ?? req.body;
  const user = await registerAccount(input);

  return sendSuccess(res, {
    statusCode: 201,
    message: 'User registered successfully',
    extra: { user },
  });
});

/**
 * Handles POST /api/auth/login using validated input from req.validated.body.
 */
export const loginUser = asyncHandler(async (req, res) => {
  const input = req.validated?.body ?? req.body;
  const { token, user } = await authenticateAccount(input);

  res.cookie(AUTH_COOKIE_NAME, token, getAuthCookieOptions());

  return sendSuccess(res, {
    statusCode: 200,
    message: 'Login successful',
    extra: { user },
  });
});

/**
 * Handles GET /api/auth/me to return the authenticated user from req.user.
 */
export const getCurrentUser = (req, res) => {
  return sendSuccess(res, {
    statusCode: 200,
    message: 'Authenticated user',
    extra: { user: req.user },
  });
};

/**
 * Handles POST /api/auth/logout by clearing the HttpOnly authentication cookie.
 */
export const logoutUser = (req, res) => {
  res.clearCookie(AUTH_COOKIE_NAME, getClearAuthCookieOptions());

  return sendSuccess(res, {
    statusCode: 200,
    message: 'Logout successful',
  });
};
