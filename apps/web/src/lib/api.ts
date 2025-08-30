import axios from 'axios';
import { 
  LoginRequest, 
  LoginResponse, 
  Doctor, 
  Patient, 
  QueueEntry, 
  Appointment,
  CreateDoctorRequest,
  CreatePatientRequest,
  CreateQueueEntryRequest,
  CreateAppointmentRequest
} from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE || 'https://front-desk-allo-production.up.railway.app';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      const refreshToken = localStorage.getItem('refreshToken');
      if (refreshToken) {
        try {
          const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {
            refreshToken,
          });
          const { accessToken, refreshToken: newRefreshToken } = response.data;
          localStorage.setItem('accessToken', accessToken);
          localStorage.setItem('refreshToken', newRefreshToken);
          
          error.config.headers.Authorization = `Bearer ${accessToken}`;
          return api.request(error.config);
        } catch (refreshError) {
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error);
  }
);

export const authApi = {
  login: (data: LoginRequest) => api.post<LoginResponse>('/auth/login', data),
  refresh: (refreshToken: string) => api.post<LoginResponse>('/auth/refresh', { refreshToken }),
};

export const doctorsApi = {
  getAll: (params?: { specialization?: string; location?: string; availableAt?: string }) =>
    api.get<Doctor[]>('/doctors', { params }),
  getById: (id: string) => api.get<Doctor>(`/doctors/${id}`),
  create: (data: CreateDoctorRequest) => api.post<Doctor>('/doctors', data),
  update: (id: string, data: Partial<CreateDoctorRequest>) => api.patch<Doctor>(`/doctors/${id}`, data),
  delete: (id: string) => api.delete(`/doctors/${id}`),
  getSlots: (id: string, date: string) => api.get<string[]>(`/doctors/${id}/slots`, { params: { date } }),
};

export const patientsApi = {
  getAll: (params?: { q?: string }) => api.get<Patient[]>('/patients', { params }),
  getById: (id: string) => api.get<Patient>(`/patients/${id}`),
  create: (data: CreatePatientRequest) => api.post<Patient>('/patients', data),
  update: (id: string, data: Partial<CreatePatientRequest>) => api.patch<Patient>(`/patients/${id}`, data),
};

export const queueApi = {
  getAll: (params?: { status?: string; doctorId?: string }) => api.get<QueueEntry[]>('/queue', { params }),
  getById: (id: string) => api.get<QueueEntry>(`/queue/${id}`),
  create: (data: CreateQueueEntryRequest) => api.post<QueueEntry>('/queue', data),
  updateStatus: (id: string, status: string) => api.patch<QueueEntry>(`/queue/${id}/status`, { status }),
  assignDoctor: (id: string, doctorId: string) => api.patch<QueueEntry>(`/queue/${id}/assign`, { doctorId }),
};

export const appointmentsApi = {
  getAll: (params?: { doctorId?: string; patientId?: string; from?: string; to?: string; status?: string }) =>
    api.get<Appointment[]>('/appointments', { params }),
  getById: (id: string) => api.get<Appointment>(`/appointments/${id}`),
  create: (data: CreateAppointmentRequest) => api.post<Appointment>('/appointments', data),
  update: (id: string, data: Partial<CreateAppointmentRequest & { status?: string }>) =>
    api.patch<Appointment>(`/appointments/${id}`, data),
  delete: (id: string) => api.delete(`/appointments/${id}`),
};

export default api;
