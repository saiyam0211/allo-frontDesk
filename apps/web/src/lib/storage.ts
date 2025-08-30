// Storage service for persisting data in localStorage
export interface StorageData {
  doctors: any[];
  patients: any[];
  appointments: any[];
  queueEntries: any[];
}

const STORAGE_KEY = 'frontDeskData';

// Initialize with default data if nothing exists
const getDefaultData = (): StorageData => ({
  doctors: [
    {
      id: '1',
      name: 'Dr. A. Mehta',
      specialization: 'Cardiology',
      gender: 'FEMALE',
      location: 'Main Wing',
      availability: {
        Mon: [['09:00', '12:00'], ['14:00', '17:00']],
        Wed: [['10:00', '13:00']],
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '2',
      name: 'Dr. R. Iyer',
      specialization: 'Dermatology',
      gender: 'MALE',
      location: 'Annexe',
      availability: {
        Tue: [['11:00', '15:00']],
        Thu: [['09:00', '12:00']],
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ],
  patients: [
    {
      id: '1',
      fullName: 'Priya Sharma',
      phone: '9000000001',
      dob: '1990-05-15',
      notes: 'Regular checkup patient',
    },
    {
      id: '2',
      fullName: 'Aman Gupta',
      phone: '9000000002',
      dob: '1985-08-22',
      notes: 'Diabetic patient',
    },
    {
      id: '3',
      fullName: 'Rajesh Kumar',
      phone: '9000000003',
      dob: '1978-12-10',
      notes: 'Hypertension monitoring',
    },
  ],
  appointments: [
    {
      id: '1',
      patient: { fullName: 'Priya Sharma' },
      doctor: { name: 'Dr. A. Mehta' },
      startTime: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
      endTime: new Date(Date.now() + 86400000 + 1800000).toISOString(), // Tomorrow + 30 min
      status: 'BOOKED',
      notes: 'Regular checkup',
    },
    {
      id: '2',
      patient: { fullName: 'Aman Gupta' },
      doctor: { name: 'Dr. R. Iyer' },
      startTime: new Date(Date.now() + 172800000).toISOString(), // Day after tomorrow
      endTime: new Date(Date.now() + 172800000 + 1800000).toISOString(),
      status: 'BOOKED',
      notes: 'Skin consultation',
    },
  ],
  queueEntries: [
    {
      id: '1',
      queueNumber: 1,
      patient: { fullName: 'John Doe' },
      status: 'WAITING',
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      queueNumber: 2,
      patient: { fullName: 'Jane Smith' },
      status: 'WITH_DOCTOR',
      createdAt: new Date().toISOString(),
    },
    {
      id: '3',
      queueNumber: 3,
      patient: { fullName: 'Bob Johnson' },
      status: 'WAITING',
      createdAt: new Date().toISOString(),
    },
  ],
});

export class StorageService {
  private static instance: StorageService;
  private data: StorageData;

  private constructor() {
    this.data = this.loadData();
  }

  static getInstance(): StorageService {
    if (!StorageService.instance) {
      StorageService.instance = new StorageService();
    }
    return StorageService.instance;
  }

  private loadData(): StorageData {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Error loading data from localStorage:', error);
    }
    return getDefaultData();
  }

  private saveData(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch (error) {
      console.error('Error saving data to localStorage:', error);
    }
  }

  // Doctors
  getDoctors() {
    return this.data.doctors;
  }

  setDoctors(doctors: any[]) {
    this.data.doctors = doctors;
    this.saveData();
  }

  addDoctor(doctor: any) {
    this.data.doctors.push(doctor);
    this.saveData();
  }

  updateDoctor(id: string, updates: any) {
    this.data.doctors = this.data.doctors.map(d => 
      d.id === id ? { ...d, ...updates, updatedAt: new Date().toISOString() } : d
    );
    this.saveData();
  }

  deleteDoctor(id: string) {
    this.data.doctors = this.data.doctors.filter(d => d.id !== id);
    this.saveData();
  }

  // Patients
  getPatients() {
    return this.data.patients;
  }

  setPatients(patients: any[]) {
    this.data.patients = patients;
    this.saveData();
  }

  addPatient(patient: any) {
    this.data.patients.push(patient);
    this.saveData();
  }

  updatePatient(id: string, updates: any) {
    this.data.patients = this.data.patients.map(p => 
      p.id === id ? { ...p, ...updates } : p
    );
    this.saveData();
  }

  deletePatient(id: string) {
    this.data.patients = this.data.patients.filter(p => p.id !== id);
    this.saveData();
  }

  // Appointments
  getAppointments() {
    return this.data.appointments;
  }

  setAppointments(appointments: any[]) {
    this.data.appointments = appointments;
    this.saveData();
  }

  addAppointment(appointment: any) {
    this.data.appointments.push(appointment);
    this.saveData();
  }

  updateAppointment(id: string, updates: any) {
    this.data.appointments = this.data.appointments.map(a => 
      a.id === id ? { ...a, ...updates } : a
    );
    this.saveData();
  }

  deleteAppointment(id: string) {
    this.data.appointments = this.data.appointments.filter(a => a.id !== id);
    this.saveData();
  }

  // Queue Entries
  getQueueEntries() {
    return this.data.queueEntries;
  }

  setQueueEntries(queueEntries: any[]) {
    this.data.queueEntries = queueEntries;
    this.saveData();
  }

  addQueueEntry(queueEntry: any) {
    // Add priority field if not present
    if (!queueEntry.priority) {
      queueEntry.priority = 1; // Default priority
    }
    
    // Generate unique queue number for the day
    const today = new Date().toDateString();
    const todayEntries = this.data.queueEntries.filter(q => 
      new Date(q.createdAt).toDateString() === today
    );
    queueEntry.queueNumber = todayEntries.length + 1;
    
    this.data.queueEntries.push(queueEntry);
    this.saveData();
  }

  updateQueueEntry(id: string, updates: any) {
    // Enforce forward-only status transitions
    if (typeof updates.status === 'string') {
      const order: Record<string, number> = { WAITING: 1, WITH_DOCTOR: 2, COMPLETED: 3 };
      const current = this.data.queueEntries.find(q => q.id === id);
      if (current && order[current.status] && order[updates.status] && order[updates.status] < order[current.status]) {
        // Reject backward transition
        return;
      }
    }
    this.data.queueEntries = this.data.queueEntries.map(q => 
      q.id === id ? { ...q, ...updates } : q
    );
    this.saveData();
  }

  deleteQueueEntry(id: string) {
    this.data.queueEntries = this.data.queueEntries.filter(q => q.id !== id);
    this.saveData();
  }

  // Get queue entries sorted by priority and creation time
  getQueueEntriesSorted() {
    return this.data.queueEntries.sort((a, b) => {
      // First sort by priority (higher priority first)
      if (a.priority !== b.priority) {
        return (b.priority || 1) - (a.priority || 1);
      }
      // Then by creation time (FIFO within same priority)
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    });
  }

  // Reset queue numbers for a new day
  resetDailyQueueNumbers() {
    const today = new Date().toDateString();
    let queueNumber = 1;
    
    this.data.queueEntries = this.data.queueEntries.map(entry => {
      const entryDate = new Date(entry.createdAt).toDateString();
      if (entryDate === today) {
        return { ...entry, queueNumber: queueNumber++ };
      }
      return entry;
    });
    
    this.saveData();
  }

  // Utility methods
  clearAllData() {
    localStorage.removeItem(STORAGE_KEY);
    this.data = getDefaultData();
  }

  exportData() {
    return this.data;
  }

  importData(data: StorageData) {
    this.data = data;
    this.saveData();
  }

  // ===== Availability & Scheduling Helpers =====
  getDoctorById(id: string) {
    return this.data.doctors.find(d => d.id === id);
  }

  // Generate 30-min slots for a given doctor on a given yyyy-mm-dd date
  generateSlotsForDoctor(doctorId: string, isoDate: string): string[] {
    const doctor = this.getDoctorById(doctorId);
    if (!doctor) return [];
    const dateObj = new Date(isoDate);
    if (isNaN(dateObj.getTime())) return [];
    const weekdayKeys = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    const dayKey = weekdayKeys[dateObj.getDay()];
    const ranges: string[][] = doctor.availability?.[dayKey] || [];
    const slots: string[] = [];
    ranges.forEach(([start, end]) => {
      let [sh, sm] = start.split(':').map(Number);
      let [eh, em] = end.split(':').map(Number);
      let startMinutes = sh * 60 + sm;
      const endMinutes = eh * 60 + em;
      while (startMinutes + 30 <= endMinutes) {
        const h = Math.floor(startMinutes / 60).toString().padStart(2, '0');
        const m = (startMinutes % 60).toString().padStart(2, '0');
        slots.push(`${h}:${m}`);
        startMinutes += 30;
      }
    });
    return slots;
  }

  // Check if doctor has a conflicting appointment at date+time (30min window)
  isDoctorConflicted(doctorName: string, isoDate: string, time: string, ignoreAppointmentId?: string): boolean {
    const start = new Date(`${isoDate}T${time}`);
    const end = new Date(start.getTime() + 30 * 60000);
    return this.data.appointments.some(a => {
      if (ignoreAppointmentId && a.id === ignoreAppointmentId) return false;
      if (a.doctor?.name !== doctorName) return false;
      if (a.status === 'CANCELED') return false;
      const appStart = new Date(a.startTime);
      const appEnd = new Date(a.endTime);
      return start < appEnd && end > appStart;
    });
  }

  // Compute next available time (naive) for a doctor from now
  getNextAvailableTimeForDoctor(doctorId: string): string | null {
    const now = new Date();
    for (let d = 0; d < 7; d++) {
      const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + d);
      const isoDate = date.toISOString().slice(0,10);
      const slots = this.generateSlotsForDoctor(doctorId, isoDate);
      for (const t of slots) {
        const doctor = this.getDoctorById(doctorId);
        if (!doctor) continue;
        if (!this.isDoctorConflicted(doctor.name, isoDate, t)) {
          return `${isoDate} ${t}`;
        }
      }
    }
    return null;
  }
}

export const storageService = StorageService.getInstance();
