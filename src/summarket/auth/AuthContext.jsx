import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  AUTH_MUTATIONS,
  AUTH_QUERIES,
  graphqlRequest,
} from '../api/graphqlClient';
import {
  STORAGE_ACCESS,
  STORAGE_REFRESH,
  hasAnyStoredToken,
  readStoredToken,
} from './sessionStorage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [accessToken, setAccessToken] = useState(() => readStoredToken(STORAGE_ACCESS));
  const [refreshToken, setRefreshToken] = useState(() => readStoredToken(STORAGE_REFRESH));
  const [user, setUser] = useState(null);
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sessionChecked, setSessionChecked] = useState(false);

  const persistTokens = useCallback((nextAccessToken, nextRefreshToken) => {
    if (nextAccessToken) {
      localStorage.setItem(STORAGE_ACCESS, nextAccessToken);
    } else {
      localStorage.removeItem(STORAGE_ACCESS);
    }

    if (nextRefreshToken) {
      localStorage.setItem(STORAGE_REFRESH, nextRefreshToken);
    } else {
      localStorage.removeItem(STORAGE_REFRESH);
    }

    setAccessToken(nextAccessToken);
    setRefreshToken(nextRefreshToken);
  }, []);

  const clearSession = useCallback(() => {
    persistTokens(null, null);
    setUser(null);
    setMenus([]);
  }, [persistTokens]);

  const loadSession = useCallback(async (token) => {
    const meData = await graphqlRequest(AUTH_QUERIES.me, {}, token);
    // Menú lateral estático en navigationMenu.js — myMenus deshabilitado por ahora.
    // const menuData = await graphqlRequest(AUTH_QUERIES.myMenus, {}, token);
    setUser(meData.me);
    setMenus([]);
    return token;
  }, []);

  const refreshAccessToken = useCallback(
    async (currentRefreshToken) => {
      const data = await graphqlRequest(AUTH_MUTATIONS.refreshToken, {
        input: { refreshToken: currentRefreshToken },
      });
      const auth = data.refreshToken;
      persistTokens(auth.accessToken, auth.refreshToken);
      setUser(auth.user);
      // const menuData = await graphqlRequest(AUTH_QUERIES.myMenus, {}, auth.accessToken);
      setMenus([]);
      return auth.accessToken;
    },
    [persistTokens],
  );

  const restoreSession = useCallback(async () => {
    const storedAccess = readStoredToken(STORAGE_ACCESS);
    const storedRefresh = readStoredToken(STORAGE_REFRESH);

    if (!storedAccess && !storedRefresh) {
      clearSession();
      return;
    }

    if (storedAccess) {
      try {
        await loadSession(storedAccess);
        return;
      } catch (error) {
        if (error.code !== 'UNAUTHORIZED' || !storedRefresh) {
          clearSession();
          return;
        }
      }
    }

    if (storedRefresh) {
      try {
        await refreshAccessToken(storedRefresh);
        return;
      } catch {
        clearSession();
      }
    }
  }, [clearSession, loadSession, refreshAccessToken]);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      setLoading(true);
      try {
        await restoreSession();
      } finally {
        if (!cancelled) {
          setLoading(false);
          setSessionChecked(true);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [restoreSession]);

  useEffect(() => {
    const onStorage = (event) => {
      if (event.key !== STORAGE_ACCESS && event.key !== STORAGE_REFRESH) {
        return;
      }
      if (!hasAnyStoredToken()) {
        clearSession();
        setSessionChecked(true);
        setLoading(false);
      }
    };

    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [clearSession]);

  const login = useCallback(
    async (email, password) => {
      const data = await graphqlRequest(AUTH_MUTATIONS.login, {
        input: { email, password },
      });

      const auth = data.login;
      persistTokens(auth.accessToken, auth.refreshToken);
      setUser(auth.user);
      await loadSession(auth.accessToken);
      setSessionChecked(true);
      return auth;
    },
    [loadSession, persistTokens],
  );

  const logout = useCallback(async () => {
    try {
      if (accessToken) {
        await graphqlRequest(
          AUTH_MUTATIONS.logout,
          { input: { refreshToken } },
          accessToken,
        );
      }
    } catch {
      // idempotent
    } finally {
      clearSession();
      setSessionChecked(true);
    }
  }, [accessToken, refreshToken, clearSession]);

  const value = useMemo(
    () => ({
      accessToken,
      user,
      menus,
      loading,
      sessionChecked,
      isAuthenticated: Boolean(accessToken && user),
      login,
      logout,
      refreshMenus: () => (accessToken ? loadSession(accessToken) : Promise.resolve()),
    }),
    [accessToken, user, menus, loading, sessionChecked, login, logout, loadSession],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
