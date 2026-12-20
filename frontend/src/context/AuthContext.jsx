import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { authApi } from '../services/authApi';
import { storage } from '../utils/storage';
import { STAFF_ROLES } from '../utils/constants';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(storage.getUser());
  const [loading, setLoading] = useState(Boolean(storage.getToken()));

  useEffect(() => {
    if (!storage.getToken()) return;
    authApi
      .me()
      .then((profile) => {
        setUser(profile);
        storage.setUser(profile);
      })
      .catch(() => {
        storage.clear();
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const persist = useCallback(({ user: profile, token }) => {
    storage.setToken(token);
    storage.setUser(profile);
    setUser(profile);
    return profile;
  }, []);

  const login = useCallback(async (credentials) => persist(await authApi.login(credentials)), [persist]);
  const register = useCallback(async (payload) => persist(await authApi.register(payload)), [persist]);
  const logout = useCallback(() => {
    storage.clear();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      login,
      register,
      logout,
      isStaff: Boolean(user && STAFF_ROLES.includes(user.role)),
      isAdmin: user?.role === 'admin',
    }),
    [user, loading, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
