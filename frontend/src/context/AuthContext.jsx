import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import API from '../api.js';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

const readUser = () => {
  try { return JSON.parse(localStorage.getItem('user')); } catch { return null; }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readUser);
  const [ready, setReady] = useState(!localStorage.getItem('token'));

  const saveSession = ({ token, user: u }) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(u));
    setUser(u);
  };

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  }, []);

  // On first load, check that a stored token is still valid
  useEffect(() => {
    if (!localStorage.getItem('token')) return;
    API.get('/auth/me')
      .then((res) => { setUser(res.data.user); localStorage.setItem('user', JSON.stringify(res.data.user)); })
      .catch((e) => { if (e.response?.status === 401) logout(); })
      .finally(() => setReady(true));
  }, [logout]);

  const login = async (email, password) => saveSession((await API.post('/auth/login', { email, password })).data);
  const register = async (name, email, password) => saveSession((await API.post('/auth/register', { name, email, password })).data);

  return <AuthContext.Provider value={{ user, ready, login, register, logout }}>{children}</AuthContext.Provider>;
}
