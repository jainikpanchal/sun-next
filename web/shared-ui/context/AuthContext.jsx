import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { verifyJwtSession } from '../services/jwt.service.js';
import { logout as logoutApi } from '../services/auth.service.js';

export const AuthContext = createContext(null);

/**
 * Normalizes and stores only safe public user fields in React memory.
 */
const sanitizeUser = (user) => {
  if (!user || typeof user !== 'object') {
    return null;
  }

  const id = user.id ? String(user.id) : '';
  const name = typeof user.name === 'string' ? user.name : '';
  const email = typeof user.email === 'string' ? user.email : '';

  if (!id || !email) {
    return null;
  }

  return { id, name, email };
};

export function AuthProvider({ children }) {
  const [user, setUserState] = useState(null);
  const [initialized, setInitialized] = useState(false);

  const setUser = useCallback((nextUser) => {
    setUserState(sanitizeUser(nextUser));
    setInitialized(true);
  }, []);

  const clearUser = useCallback(() => {
    setUserState(null);
    setInitialized(true);
  }, []);

  const refreshUser = useCallback(async () => {
    try {
      const result = await verifyJwtSession();
      const safeUser = result.authenticated ? sanitizeUser(result.user) : null;
      setUserState(safeUser);
      return safeUser;
    } catch {
      setUserState(null);
      return null;
    } finally {
      setInitialized(true);
    }
  }, []);

  const logoutUser = useCallback(async () => {
    try {
      await logoutApi();
    } finally {
      setUserState(null);
      setInitialized(true);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      initialized,
      setUser,
      clearUser,
      refreshUser,
      logoutUser,
    }),
    [user, initialized, setUser, clearUser, refreshUser, logoutUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
