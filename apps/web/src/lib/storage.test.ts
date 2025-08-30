// Basic unit tests for storage service
// Note: These are simplified tests for demonstration

describe('StorageService', () => {
  let storageService: any;

  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
    // Reinitialize storage service
    storageService = require('./storage').storageService;
  });

  test('should add and retrieve doctors', () => {
    const doctor = {
      id: '1',
      name: 'Dr. Test',
      specialization: 'Cardiology',
      gender: 'MALE',
      location: 'Main Wing',
      availability: {},
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    storageService.addDoctor(doctor);
    const doctors = storageService.getDoctors();
    
    expect(doctors).toHaveLength(3); // 2 default + 1 new
    expect(doctors.find(d => d.name === 'Dr. Test')).toBeDefined();
  });

  test('should add and retrieve patients', () => {
    const patient = {
      id: '1',
      fullName: 'John Test',
      phone: '1234567890',
      dob: '1990-01-01',
      notes: 'Test patient',
    };

    storageService.addPatient(patient);
    const patients = storageService.getPatients();
    
    expect(patients).toHaveLength(4); // 3 default + 1 new
    expect(patients.find(p => p.fullName === 'John Test')).toBeDefined();
  });

  test('should add and retrieve appointments', () => {
    const appointment = {
      id: '1',
      patient: { fullName: 'John Test' },
      doctor: { name: 'Dr. Test' },
      startTime: new Date().toISOString(),
      endTime: new Date(Date.now() + 1800000).toISOString(),
      status: 'BOOKED',
      notes: 'Test appointment',
    };

    storageService.addAppointment(appointment);
    const appointments = storageService.getAppointments();
    
    expect(appointments).toHaveLength(3); // 2 default + 1 new
    expect(appointments.find(a => a.patient.fullName === 'John Test')).toBeDefined();
  });

  test('should add and retrieve queue entries', () => {
    const queueEntry = {
      id: '1',
      queueNumber: 1,
      patient: { fullName: 'John Test' },
      status: 'WAITING',
      priority: 1,
      createdAt: new Date().toISOString(),
    };

    storageService.addQueueEntry(queueEntry);
    const queueEntries = storageService.getQueueEntries();
    
    expect(queueEntries).toHaveLength(4); // 3 default + 1 new
    expect(queueEntries.find(q => q.patient.fullName === 'John Test')).toBeDefined();
  });

  test('should sort queue entries by priority and time', () => {
    const highPriorityEntry = {
      id: '1',
      queueNumber: 1,
      patient: { fullName: 'High Priority' },
      status: 'WAITING',
      priority: 3,
      createdAt: new Date(Date.now() + 1000).toISOString(),
    };

    const lowPriorityEntry = {
      id: '2',
      queueNumber: 2,
      patient: { fullName: 'Low Priority' },
      status: 'WAITING',
      priority: 1,
      createdAt: new Date().toISOString(),
    };

    storageService.addQueueEntry(highPriorityEntry);
    storageService.addQueueEntry(lowPriorityEntry);
    
    const sortedEntries = storageService.getQueueEntriesSorted();
    const highPriorityIndex = sortedEntries.findIndex(q => q.patient.fullName === 'High Priority');
    const lowPriorityIndex = sortedEntries.findIndex(q => q.patient.fullName === 'Low Priority');
    
    expect(highPriorityIndex).toBeLessThan(lowPriorityIndex);
  });
});
