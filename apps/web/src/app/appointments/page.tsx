'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { storageService } from '@/lib/storage';
import { Modal } from '@/components/ui/modal';
import { DatePicker } from '@/components/ui/date-picker';
import { TimePicker } from '@/components/ui/time-picker';

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  gender: string;
  location: string;
  availability: Record<string, string[][]>;
}

interface Appointment {
  id: string;
  patient: {
    fullName: string;
  };
  doctor: {
    name: string;
  };
  startTime: string;
  endTime: string;
  status: 'BOOKED' | 'COMPLETED' | 'CANCELED';
  notes?: string;
}

interface Patient {
  id: string;
  fullName: string;
  phone: string;
}

export default function AppointmentsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');
  const [selectedPatient, setSelectedPatient] = useState('');
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [notes, setNotes] = useState('');
  const [showRescheduleModal, setShowRescheduleModal] = useState<null | string>(null);
  const [rescheduleDate, setRescheduleDate] = useState('');
  const [rescheduleTime, setRescheduleTime] = useState('');
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [timePickerOpen, setTimePickerOpen] = useState(false);
  const [rescheduleDatePickerOpen, setRescheduleDatePickerOpen] = useState(false);
  const [rescheduleTimePickerOpen, setRescheduleTimePickerOpen] = useState(false);

  useEffect(() => {
    // Load data from storage
    setDoctors(storageService.getDoctors());
    setAppointments(storageService.getAppointments());
    setPatients(storageService.getPatients());
  }, []);

  const handleBookAppointment = async () => {
    if (!selectedPatient || !selectedDoctor || !selectedDate || !selectedTimeSlot) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      const startTime = new Date(`${selectedDate}T${selectedTimeSlot}`);
      const endTime = new Date(startTime.getTime() + 30 * 60000); // 30 minutes

      // Check for conflicts
      const doctor = doctors.find(d => d.id === selectedDoctor);
      const conflictingAppointment = appointments.find(appointment => {
        if (appointment.doctor?.name !== doctor?.name) return false;
        if (appointment.status === 'CANCELED') return false;
        
        const appStart = new Date(appointment.startTime);
        const appEnd = new Date(appointment.endTime);
        
        // Check if the new appointment overlaps with existing one
        return (startTime < appEnd && endTime > appStart);
      });

      if (conflictingAppointment) {
        alert('This time slot conflicts with an existing appointment. Please choose a different time.');
        return;
      }

      // Find patient and doctor names
      const patient = patients.find(p => p.id === selectedPatient);

      const newAppointment: Appointment = {
        id: Date.now().toString(),
        patient: { fullName: patient?.fullName || 'Unknown Patient' },
        doctor: { name: doctor?.name || 'Unknown Doctor' },
        startTime: startTime.toISOString(),
        endTime: endTime.toISOString(),
        status: 'BOOKED',
        notes,
      };

      storageService.addAppointment(newAppointment);
      setAppointments(storageService.getAppointments());
      setShowBookingModal(false);
      
      // Reset form
      setSelectedPatient('');
      setSelectedDoctor('');
      setSelectedDate('');
      setSelectedTimeSlot('');
      setNotes('');
    } catch (error) {
      console.error('Error booking appointment:', error);
      alert('Error booking appointment');
    }
  };

  const handleCancelAppointment = async (appointmentId: string) => {
    try {
      storageService.updateAppointment(appointmentId, { status: 'CANCELED' });
      setAppointments(storageService.getAppointments());
    } catch (error) {
      console.error('Error canceling appointment:', error);
      alert('Error canceling appointment');
    }
  };

  const handleCompleteAppointment = async (appointmentId: string) => {
    try {
      storageService.updateAppointment(appointmentId, { status: 'COMPLETED' });
      setAppointments(storageService.getAppointments());
    } catch (error) {
      console.error('Error completing appointment:', error);
      alert('Error updating appointment');
    }
  };

  const openReschedule = (appointmentId: string) => {
    const appt = appointments.find(a => a.id === appointmentId);
    if (!appt) return;
    setShowRescheduleModal(appointmentId);
    setRescheduleDate(appt.startTime.slice(0,10));
    setRescheduleTime(appt.startTime.slice(11,16));
  };

  const handleReschedule = () => {
    if (!showRescheduleModal || !rescheduleDate || !rescheduleTime) return;
    const appt = appointments.find(a => a.id === showRescheduleModal);
    if (!appt) return;
    const doctorName = appt.doctor.name;
    if (storageService.isDoctorConflicted(doctorName, rescheduleDate, rescheduleTime, appt.id)) {
      alert('New time conflicts with another appointment for this doctor.');
      return;
    }
    const start = new Date(`${rescheduleDate}T${rescheduleTime}`).toISOString();
    const end = new Date(new Date(`${rescheduleDate}T${rescheduleTime}`).getTime() + 30*60000).toISOString();
    storageService.updateAppointment(appt.id, { startTime: start, endTime: end, status: 'BOOKED' });
    setAppointments(storageService.getAppointments());
    setShowRescheduleModal(null);
  };

  const filteredDoctors = doctors.filter(doctor => {
    if (selectedSpecialization && doctor.specialization !== selectedSpecialization) return false;
    if (selectedLocation && doctor.location !== selectedLocation) return false;
    return true;
  });

  const specializations = Array.from(new Set(doctors.map(d => d.specialization)));
  const locations = Array.from(new Set(doctors.map(d => d.location)));

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '12:30', '14:00', '14:30', '15:00', '15:30',
    '16:00', '16:30', '17:00', '17:30'
  ];
  const derivedSlots = selectedDoctor && selectedDate
    ? storageService.generateSlotsForDoctor(selectedDoctor, selectedDate)
    : [];

  // Doctor status helpers for the Available Doctors panel
  const getDoctorStatusForDate = (doctor: Doctor, isoDate: string) => {
    const slots = storageService.generateSlotsForDoctor(doctor.id, isoDate);
    if (!slots.length) return { label: 'Off Duty', tone: 'danger' as const, next: storageService.getNextAvailableTimeForDoctor(doctor.id) };
    // Find first free slot
    const free = slots.find(t => !storageService.isDoctorConflicted(doctor.name, isoDate, t));
    if (free) return { label: 'Available', tone: 'success' as const, next: `${isoDate} ${free}` };
    // Busy for the day; compute next available
    return { label: 'Busy', tone: 'warning' as const, next: storageService.getNextAvailableTimeForDoctor(doctor.id) };
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-h1 font-semibold text-text">Appointments</h1>
        <Button 
          onClick={() => setShowBookingModal(true)}
          className="bg-primary text-primary-contrast"
        >
          Book Appointment
        </Button>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Select
            value={selectedSpecialization}
            onChange={(e) => setSelectedSpecialization(e.target.value)}
            className="bg-muted/60 border border-border"
          >
            <option value="">All Specializations</option>
            {specializations.map(spec => (
              <option key={spec} value={spec}>{spec}</option>
            ))}
          </Select>

          <Select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="bg-muted/60 border border-border"
          >
            <option value="">All Locations</option>
            {locations.map(loc => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </Select>

          <Button variant="ghost" onClick={() => setDatePickerOpen(true)} className="justify-start h-10">
            {selectedDate ? selectedDate : 'Select Date'}
          </Button>

          <Select
            value={selectedTimeSlot}
            onChange={(e) => setSelectedTimeSlot(e.target.value)}
            className="bg-muted/60 border border-border"
          >
            <option value="">All Time Slots</option>
            {(derivedSlots.length ? derivedSlots : timeSlots).map(slot => (
              <option key={slot} value={slot}>{slot}</option>
            ))}
          </Select>
        </div>
      </Card>

      {/* Available Doctors Panel */}
      <Card className="p-4">
        <h3 className="text-h3 font-medium text-text mb-4">Available Doctors</h3>
        <div className="space-y-3">
          {filteredDoctors.map((doctor) => {
            const today = selectedDate || new Date().toISOString().slice(0,10);
            const status = getDoctorStatusForDate(doctor as any, today);
            return (
              <div key={doctor.id} className="flex items-center justify-between p-3 bg-muted/40 rounded-lg">
                <div>
                  <p className="font-medium text-text">{doctor.name}</p>
                  <p className="text-text-muted text-small">{doctor.specialization}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge tone={status.tone}>{status.label}</Badge>
                  <span className="text-text-muted text-small">Next available: {status.next ? status.next : '—'}</span>
                  <Button size="sm" variant="ghost" onClick={() => setSelectedDoctor(doctor.id)}>View Schedule</Button>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Appointments Table */}
      <Card className="p-4">
        <div className="overflow-auto border border-border rounded-2xl">
          <table className="w-full">
            <thead className="bg-muted text-text-muted text-[12px] sticky top-0 z-[-10]">
              <tr>
                <th className="px-4 py-2.5 text-left">Appt#</th>
                <th className="px-4 py-2.5 text-left">Patient</th>
                <th className="px-4 py-2.5 text-left">Doctor</th>
                <th className="px-4 py-2.5 text-left">Time</th>
                <th className="px-4 py-2.5 text-left">Status</th>
                <th className="px-4 py-2.5 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-text-muted">No appointments yet. Use “Book Appointment” to create one.</td>
                </tr>
              )}
              {appointments.map((appointment, idx) => (
                <tr key={appointment.id} className={cn("border-b border-border hover:bg-muted/40", idx % 2 === 1 ? "bg-muted/20" : "bg-transparent") }>
                  <td className="px-4 py-2.5 text-[14px] text-text">
                    {appointment.id.slice(0, 8)}
                  </td>
                  <td className="px-4 py-2.5 text-[14px] text-text">
                    {appointment.patient.fullName}
                  </td>
                  <td className="px-4 py-2.5 text-[14px] text-text">
                    {appointment.doctor.name}
                  </td>
                  <td className="px-4 py-2.5 text-[14px] text-text">
                    {new Date(appointment.startTime).toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </td>
                  <td className="px-4 py-2.5">
                    <Badge status={appointment.status}>
                      {appointment.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-2.5 text-[14px] text-text">
                    <div className="flex gap-2">
                      {appointment.status === 'BOOKED' && (
                        <>
                          <Button onClick={() => openReschedule(appointment.id)} className="bg-transparent text-text border-border hover:bg-muted text-xs px-2 py-1">Reschedule</Button>
                          <Button onClick={() => handleCompleteAppointment(appointment.id)} className="bg-success text-white text-xs px-2 py-1">Complete</Button>
                          <Button onClick={() => handleCancelAppointment(appointment.id)} className="bg-danger text-white text-xs px-2 py-1">Cancel</Button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center" onKeyDown={(e) => { if (e.key === 'Escape') setShowBookingModal(false); }}>
          <div className="bg-surface rounded-2xl border border-border p-6 w-[520px] max-w-[90vw] mx-auto" role="dialog" aria-modal="true">
            <h2 className="text-h2 font-semibold text-text mb-4">Book Appointment</h2>
            
            <div className="space-y-4">
              <Select
                value={selectedPatient}
                onChange={(e) => setSelectedPatient(e.target.value)}
                className="bg-muted/60 border border-border"
              >
                <option value="">Select Patient</option>
                {patients.map(patient => (
                  <option key={patient.id} value={patient.id}>{patient.fullName}</option>
                ))}
              </Select>

              <Select
                value={selectedDoctor}
                onChange={(e) => setSelectedDoctor(e.target.value)}
                className="bg-muted/60 border border-border"
              >
                <option value="">Select Doctor</option>
                {filteredDoctors.map(doctor => (
                  <option key={doctor.id} value={doctor.id}>{doctor.name} - {doctor.specialization}</option>
                ))}
              </Select>

              <Button variant="ghost" onClick={() => setDatePickerOpen(true)} className="justify-start h-10">
                {selectedDate ? selectedDate : 'Select Date'}
              </Button>

              <Button variant="ghost" onClick={() => setTimePickerOpen(true)} className="justify-start h-10">
                {selectedTimeSlot ? selectedTimeSlot : 'Select Time Slot'}
              </Button>

              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-muted/60 border border-border rounded-xl px-3 py-2 text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Notes (optional)"
                rows={3}
              />
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <Button
                onClick={() => setShowBookingModal(false)}
                className="bg-transparent text-text border-border hover:bg-muted"
              >
                Cancel
              </Button>
              <Button
                onClick={(e) => { e.preventDefault(); handleBookAppointment(); }}
                className="bg-primary text-primary-contrast"
              >
                Book Appointment
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Picker Modals */}
      <Modal open={datePickerOpen} onClose={() => setDatePickerOpen(false)}>
        <h3 className="text-h3 text-text mb-4">Select Date</h3>
        <DatePicker initial={selectedDate} onSelect={(d) => { setSelectedDate(d); setDatePickerOpen(false); }} />
      </Modal>

      <Modal open={timePickerOpen} onClose={() => setTimePickerOpen(false)}>
        <h3 className="text-h3 text-text mb-4">Select Time Slot</h3>
        <TimePicker
          slots={(derivedSlots.length ? derivedSlots : timeSlots)}
          selected={selectedTimeSlot}
          onSelect={(t) => { setSelectedTimeSlot(t); setTimePickerOpen(false); }}
        />
      </Modal>

      <Modal open={rescheduleDatePickerOpen} onClose={() => setRescheduleDatePickerOpen(false)}>
        <h3 className="text-h3 text-text mb-4">Select Date</h3>
        <DatePicker initial={rescheduleDate} onSelect={(d) => { setRescheduleDate(d); setRescheduleDatePickerOpen(false); }} />
      </Modal>

      <Modal open={rescheduleTimePickerOpen} onClose={() => setRescheduleTimePickerOpen(false)}>
        <h3 className="text-h3 text-text mb-4">Select Time Slot</h3>
        {(() => {
          const appt = appointments.find(a => a.id === showRescheduleModal);
          const doctor = appt ? doctors.find(d => d.name === appt.doctor.name) : undefined;
          const slots = doctor && rescheduleDate ? storageService.generateSlotsForDoctor(doctor.id, rescheduleDate) : [];
          return (
            <TimePicker
              slots={slots}
              selected={rescheduleTime}
              onSelect={(t) => { setRescheduleTime(t); setRescheduleTimePickerOpen(false); }}
            />
          );
        })()}
      </Modal>

      {showRescheduleModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center" onKeyDown={(e) => { if (e.key === 'Escape') setShowRescheduleModal(null); if (e.key === 'Enter' && rescheduleTime) handleReschedule(); }}>
          <div className="bg-surface rounded-2xl border border-border p-6 w-[520px] max-w-[90vw] mx-auto" role="dialog" aria-modal="true">
            <h2 className="text-h2 font-semibold text-text mb-4">Reschedule Appointment</h2>
            <div className="space-y-4">
              <Button variant="ghost" onClick={() => setRescheduleDatePickerOpen(true)} className="justify-start h-10">
                {rescheduleDate ? rescheduleDate : 'Select Date'}
              </Button>
              <Button variant="ghost" onClick={() => setRescheduleTimePickerOpen(true)} className="justify-start h-10">
                {rescheduleTime ? rescheduleTime : 'Select Time Slot'}
              </Button>
            </div>
            <div className="flex justify-end space-x-3 mt-6">
              <Button onClick={() => setShowRescheduleModal(null)} className="bg-transparent text-text border-border hover:bg-muted">Cancel</Button>
              <Button onClick={handleReschedule} className="bg-primary text-primary-contrast" disabled={!rescheduleTime}>Confirm</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
