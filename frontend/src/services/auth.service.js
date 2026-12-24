import { apiRequest } from './api.service.js';

/**
 * Registers a new user account via POST /api/auth/register.
 */
export const register = ({ name, email, password }) =>
  apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  });

/**
 * Authenticates an existing user via POST /api/auth/login (sets HttpOnly cookie).
 */
export const login = ({ email, password }) =>
  apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

/**
 * Fetches the currently authenticated user via GET /api/auth/me.
 * Returns { authenticated: false, user: null } when not logged in (HTTP 401).
 */
export const getCurrentUser = async () => {
  try {
    const data = await apiRequest('/auth/me', {
      method: 'GET',
    });

    return {
      authenticated: Boolean(data?.success && data?.user),
      user: data?.user || null,
    };
  } catch (err) {
    if (err.status === 401) {
      return { authenticated: false, user: null };
    }
    throw err;
  }
};

/**
 * Logs out the current user via POST /api/auth/logout and clears the HttpOnly cookie.
 */
export const logout = () =>
  apiRequest('/auth/logout', {
    method: 'POST',
  });
