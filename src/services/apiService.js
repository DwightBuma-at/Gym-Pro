import axios from 'axios';

/**
 * API Service - Handles all HTTP requests to the backend
 * Uses Axios with interceptors for error handling, auth, and request/response transformation
 */

// Create Axios instance with base config
const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api',
  timeout: parseInt(process.env.REACT_APP_API_TIMEOUT) || 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Request Interceptor - Runs before request is sent
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Log request in debug mode
    if (process.env.REACT_APP_DEBUG_MODE === 'true') {
      console.log('API Request:', config.method.toUpperCase(), config.url, config.data);
    }

    return config;
  },
  (error) => {
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

// Response Interceptor - Runs after response is received
apiClient.interceptors.response.use(
  (response) => {
    if (process.env.REACT_APP_DEBUG_MODE === 'true') {
      console.log('API Response:', response.status, response.data);
    }
    return response.data;
  },
  (error) => {
    // Handle different error types
    if (error.response) {
      // Server responded with error status
      console.error('Response Error:', error.response.status, error.response.data);
      
      if (error.response.status === 401) {
        // Unauthorized - clear token and redirect to login
        localStorage.removeItem('authToken');
        window.location.href = '/login';
      }
    } else if (error.request) {
      // Request made but no response
      console.error('No Response Error:', error.request);
    } else {
      // Error in request setup
      console.error('Request Setup Error:', error.message);
    }

    return Promise.reject(error);
  }
);

/**
 * API Endpoints
 */
const API = {
  // Members endpoints
  members: {
    getAll: () => apiClient.get('/members'),
    getById: (id) => apiClient.get(`/members/${id}`),
    create: (data) => apiClient.post('/members', data),
    update: (id, data) => apiClient.put(`/members/${id}`, data),
    delete: (id) => apiClient.delete(`/members/${id}`),
    search: (query) => apiClient.get(`/members/search?q=${query}`),
  },

  // Attendance endpoints
  attendance: {
    getAll: () => apiClient.get('/attendance'),
    getByDate: (date) => apiClient.get(`/attendance?date=${date}`),
    checkIn: (memberId) => apiClient.post('/attendance/check-in', { memberId }),
    checkOut: (attendanceId) => apiClient.post(`/attendance/${attendanceId}/check-out`),
    getStats: () => apiClient.get('/attendance/stats'),
  },

  // Dashboard endpoints
  dashboard: {
    getStats: () => apiClient.get('/dashboard/stats'),
    getRecentActivity: () => apiClient.get('/dashboard/activity'),
    getRevenue: () => apiClient.get('/dashboard/revenue'),
  },

  // Auth endpoints (example)
  auth: {
    login: (credentials) => apiClient.post('/auth/login', credentials),
    logout: () => apiClient.post('/auth/logout'),
    refresh: () => apiClient.post('/auth/refresh'),
  },
};

export default API;
export { apiClient };
