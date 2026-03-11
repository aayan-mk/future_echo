import axios from 'axios';

const API_BASE = '/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' }
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('futureEchoToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 responses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('futureEchoToken');
      localStorage.removeItem('futureEchoUser');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth
export const registerUser = (data) => api.post('/auth/register', data);
export const loginUser = (data) => api.post('/auth/login', data);

// User
export const getProfile = () => api.get('/user/profile');
export const updateProfile = (data) => api.post('/user/update', data);

// Future
export const generatePaths = () => api.post('/future/generate');
export const getTimeline = (pathId) => api.get(`/future/timeline${pathId ? `?pathId=${pathId}` : ''}`);
export const getSkillsGap = (pathId) => api.get(`/future/skills-gap${pathId ? `?pathId=${pathId}` : ''}`);

// Simulation
export const runSimulation = (data) => api.post('/simulation/run', data);
export const getResults = () => api.get('/simulation/results');
export const getDecisionOptions = () => api.get('/simulation/decisions');

// Chat
export const chatWithFutureSelf = (message) => api.post('/chat/future-self', { message });

export default api;
