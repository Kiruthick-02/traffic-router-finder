import React, { createContext, useState, useEffect, useCallback } from 'react';
import { jwtDecode } from 'jwt-decode';
import api from '../utils/api'; // Your centralized axios instance

// 1. Create and export the context object itself.
// This is what the `useAuth` hook will use.
export const AuthContext = createContext(null);

// 2. Create the Provider component. This component will wrap your entire application.
export const AuthProvider = ({ children }) => {
  // --- STATE MANAGEMENT ---
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // Start as `true` to indicate the initial check is running.
  const [error, setError] = useState(null);

  // --- INITIAL AUTHENTICATION CHECK ---
  // This effect runs ONLY ONCE when the app first loads.
  useEffect(() => {
    const token = localStorage.getItem('token');
    
    try {
      if (token) {
        const decoded = jwtDecode(token);
        // Security Check: Make sure the token is not expired.
        if (decoded.exp * 1000 < Date.now()) {
          localStorage.removeItem('token');
        } else {
          // If the token is valid, configure the app to be in a "logged in" state.
          api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
          setUser({ id: decoded.id, role: decoded.role });
        }
      }
    } catch (e) {
      // If the token is malformed or invalid, clear it.
      localStorage.removeItem('token');
    } finally {
      // CRITICAL: Set loading to false after the check is complete.
      // This signals to `ProtectedRoute` that it can now safely decide whether to render or redirect.
      setLoading(false);
    }
  }, []); // The empty array `[]` ensures this effect runs only once on mount.

  // --- LOGIN FUNCTION ---
  // Wrapped in `useCallback` for performance optimization.
  const login = useCallback(async (credentials) => {
    setError(null); // Clear previous errors
    try {
      const response = await api.post('/auth/login', credentials);
      const { token } = response.data;

      localStorage.setItem('token', token);
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
      const decoded = jwtDecode(token);
      setUser({ id: decoded.id, role: decoded.role });
      
      return true; // Return true on success
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Login failed. Please check credentials.';
      setError(errorMessage);
      return false; // Return false on failure
    }
  }, []);

  // --- LOGOUT FUNCTION ---
  // Wrapped in `useCallback` for performance optimization.
  const logout = useCallback(() => {
    localStorage.removeItem('token');
    delete api.defaults.headers.common['Authorization'];
    setUser(null);
    window.location.href = '/login'; // Force redirect to ensure a clean state
  }, []);

  // The `value` object contains all the state and functions that will be provided to child components.
  const contextValue = { user, loading, error, login, logout };

  return (
    <AuthContext.Provider value={contextValue}>
      {/* 
        This is a key part of the fix: don't render the rest of the app 
        until the initial `loading` state is false. This prevents the 
        "redirect on refresh" bug.
      */}
      {!loading && children}
    </AuthContext.Provider>
  );
};