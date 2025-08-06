import React, { useState, createContext, useContext, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('mdm_token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('mdm_user');
    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, [token]);

  const login = async (email, password) => {
    const { token, user } = await api.login(email, password);
    setToken(token);
    setUser(user);
    api.setAuthToken(token);
    localStorage.setItem('mdm_token', token);
    localStorage.setItem('mdm_user', JSON.stringify(user));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    api.setAuthToken(null);
    localStorage.removeItem('mdm_token');
    localStorage.removeItem('mdm_user');
  };

  const value = { user, token, login, logout, isAuthenticated: !!user };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};