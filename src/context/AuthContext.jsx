import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from '../services/api.js';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);
export const homeFor = (role) => {
  if (role === 'PATIENT') return '/patient';
  if (role === 'DOCTOR') return '/admin/appointments';
  if (['LAB_STAFF', 'PHARMACY_STAFF', 'DAYCARE_STAFF'].includes(role)) return '/admin/enquiries';
  if (role === 'ACCOUNTS_STAFF') return '/admin/loyalty';
  return '/admin';
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [splash, setSplash] = useState(null);
  const endSplash = useCallback(() => setSplash(null), []);
  const [ready, setReady] = useState(!localStorage.getItem('phc_token'));

  useEffect(() => {
    if (!localStorage.getItem('phc_token')) return;
    api.get('/auth/me')
      .then((r) => setUser(r.data))
      .catch(() => localStorage.removeItem('phc_token'))
      .finally(() => setReady(true));
  }, []);

  const start = async (path, body) => {
    const { data } = await api.post(path, body);
    localStorage.setItem('phc_token', data.token);
    setUser(data.user);
    setSplash(data.user);
    return data.user;
  };
  const value = {
    user,
    ready,
    setUser,
    splash,
    endSplash,
    login: (body) => start('/auth/login', body),
    register: (body) => start('/auth/register', body),
    logout: () => { localStorage.removeItem('phc_token'); setUser(null); },
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
