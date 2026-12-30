import { getCurrentUser } from './auth.service.js';

/**
 * Frontend JWT session service.
 * Authentication tokens are stored strictly in backend HttpOnly cookies
 * (never in localStorage or sessionStorage). This service verifies the
 * active JWT session via GET /api/auth/me.
 */
export const verifyJwtSession = async () => {
  return getCurrentUser();
};

export const isJwtSessionActive = async () => {
  try {
    const result = await getCurrentUser();
    return Boolean(result?.authenticated);
  } catch {
    return false;
  }
};
