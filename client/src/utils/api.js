// client/src/utils/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: '/api', // Use relative path now
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to handle token expiration or other auth errors
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      // For example, redirect to login or refresh token
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;