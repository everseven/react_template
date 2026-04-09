import { createContext, useContext, useMemo, useState } from 'react';
import { loginApi, logoutApi } from '../services/auth';

const AuthContext = createContext(null);
const TOKEN_KEY = 'admin-demo-token';
const USER_KEY = 'admin-demo-user';

function getStoredUser() {
  const raw = localStorage.getItem(USER_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem(TOKEN_KEY) || '');
  const [user, setUser] = useState(getStoredUser);
  const [loading, setLoading] = useState(false);

  const value = useMemo(
    () => ({
      token,
      user,
      loading,
      isAuthenticated: Boolean(token),
      async login(payload) {
        setLoading(true);
        try {
          const data = await loginApi(payload);
          localStorage.setItem(TOKEN_KEY, data.token);
          localStorage.setItem(USER_KEY, JSON.stringify(data.user));
          setToken(data.token);
          setUser(data.user);
          return data;
        } finally {
          setLoading(false);
        }
      },
      async logout() {
        await logoutApi();
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        setToken('');
        setUser(null);
      },
    }),
    [loading, token, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
