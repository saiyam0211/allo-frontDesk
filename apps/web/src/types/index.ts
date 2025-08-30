export interface User {
  id: string;
  email: string;
  role: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  location: string;
  availability: Record<string, string[][]>;
  createdAt: string;
  updatedAt: string;
}

export interface Patient {
  id: string;
  fullName: string;
  phone: string;
  dob: string;
  notes?: string;
}

export interface QueueEntry {
  id: string;
  queueNumber: number;
  patientId: string;
  doctorId?: string;
  status: 'WAITING' | 'WITH_DOCTOR' | 'COMPLETED';
  priority: number;
  createdAt: string;
  completedAt?: string;
  patient?: Patient;
  doctor?: Doctor;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  startTime: string;
  endTime: string;
  status: 'BOOKED' | 'COMPLETED' | 'CANCELED';
  notes?: string;
  patient?: Patient;
  doctor?: Doctor;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface CreateDoctorRequest {
  name: string;
  specialization: string;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  location: string;
  availability: Record<string, string[][]>;
}

export interface CreatePatientRequest {
  fullName: string;
  phone: string;
  dob: string;
  notes?: string;
}

export interface CreateQueueEntryRequest {
  patientId: string;
  doctorId?: string;
  priority?: number;
}

export interface CreateAppointmentRequest {
  patientId: string;
  doctorId: string;
  startTime: string;
  endTime: string;
  notes?: string;
}
