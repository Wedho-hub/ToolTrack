import axios from 'axios';

// Determine the correct API URL based on environment
const getApiUrl = () => {
  // In development, always use localhost (keeps dev predictable)
  if (import.meta.env.DEV || window.location.hostname === 'localhost') {
    return 'http://localhost:5000/api';
  }

  // In production, prefer the environment variable. Normalize so it ends with '/api'
  const raw = import.meta.env.VITE_API_URL || '';
  if (!raw) {
    // eslint-disable-next-line no-console
    console.warn('[api] VITE_API_URL is not set. Falling back to http://localhost:5000/api — update Netlify/hosting env var to your backend URL');
    return 'http://localhost:5000/api';
  }

  // Normalize: ensure no trailing slash and append /api if missing
  let normalized = raw.replace(/\/+$/, '');
  if (!normalized.endsWith('/api')) normalized = `${normalized}/api`;
  return normalized;
};

// Create axios instance with base configuration
const API = axios.create({
  baseURL: getApiUrl(),
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // allow sending cookies if needed
});

// Request interceptor to add auth token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const url = error.config?.url || '';
      // Skip redirect for auth endpoints — a 401 there means wrong credentials,
      // not an expired session. Only redirect for protected resource requests.
      const isAuthEndpoint = url.includes('/auth/login') || url.includes('/auth/register');
      if (!isAuthEndpoint) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// --- API calls ---

// Auth API calls
export const authAPI = {
  login: (credentials) => API.post('/auth/login', credentials),
  register: (userData) => API.post('/auth/register', userData),
  getCurrentUser: () => API.get('/auth/me'),
};

// Tools API calls
export const toolsAPI = {
  getAll: (params) => API.get('/tools', { params }),
  getById: (id) => API.get(`/tools/${id}`),
  create: (toolData) => API.post('/tools', toolData),
  update: (id, toolData) => API.put(`/tools/${id}`, toolData),
  delete: (id) => API.delete(`/tools/${id}`),
  assign: (id, assignmentData) => API.post(`/tools/${id}/assign`, assignmentData),
  getMyTools: () => API.get('/tools/my-tools'),

  // Two-step return workflow
  requestReturn: (id) => API.post(`/tools/${id}/request-return`),
  confirmReturn: (id) => API.post(`/tools/${id}/confirm-return`),
  rejectReturn: (id, reason) => API.post(`/tools/${id}/reject-return`, { reason }),
};

// Users API calls
export const usersAPI = {
  getAll: () => API.get('/users'),
  getById: (id) => API.get(`/users/${id}`),
  create: (userData) => API.post('/users', userData),
  update: (id, userData) => API.put(`/users/${id}`, userData),
  delete: (id) => API.delete(`/users/${id}`),
};

export default API;
