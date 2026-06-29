import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
});

// Attach token to every request if available
API.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (user?.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

// ─── Auth ────────────────────────────────────────
export const registerUser = (userData) => API.post('/auth/register', userData);
export const loginUser = (credentials) => API.post('/auth/login', credentials);
export const getMe = () => API.get('/auth/me');

// ─── Appointments ────────────────────────────────
export const createAppointment = (data) => API.post('/appointments', data);
export const getAppointments = () => API.get('/appointments');
export const getAppointment = (id) => API.get(`/appointments/${id}`);
export const updateAppointment = (id, data) => API.put(`/appointments/${id}`, data);
export const deleteAppointment = (id) => API.delete(`/appointments/${id}`);

// ─── Contact ─────────────────────────────────────
export const submitContact = (data) => API.post('/contact', data);
export const getContacts = () => API.get('/contact');
export const deleteContact = (id) => API.delete(`/contact/${id}`);

export default API;
