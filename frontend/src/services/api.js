import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
};

export const appointmentsAPI = {
  getAppointments: () => api.get('/appointments/'),
  createAppointment: (appointment) => api.post('/appointments/', appointment),
  getDoctors: () => api.get('/appointments/doctors'),
  getPatients: () => api.get('/appointments/patients'),
};

export const medicalRecordsAPI = {
  getMedicalRecords: () => api.get('/medical-records/'),
  createMedicalRecord: (record) => api.post('/medical-records/', record),
};

export const notificationsAPI = {
  sendPrescriptionReminder: (notification) => api.post('/notifications/send-prescription-reminder', notification),
  sendAppointmentConfirmation: (appointmentId) => api.post(`/notifications/appointment-confirmation?appointment_id=${appointmentId}`),
};

export default api;