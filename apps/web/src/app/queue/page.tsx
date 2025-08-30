'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { storageService } from '@/lib/storage';

interface QueueEntry {
  id: string;
  queueNumber: number;
  patient: {
    fullName: string;
  };
  doctor?: {
    name: string;
  };
  status: 'WAITING' | 'WITH_DOCTOR' | 'COMPLETED';
  priority?: number;
  createdAt: string;
}

interface Doctor {
  id: string;
  name: string;
  specialization: string;
}

interface Patient {
  id: string;
  fullName: string;
  phone: string;
}

export default function QueuePage() {
  const [queueEntries, setQueueEntries] = useState<QueueEntry[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState('');
  const [selectedQueueDoctor, setSelectedQueueDoctor] = useState('');

  useEffect(() => {
    // Load data from storage
    setQueueEntries(storageService.getQueueEntriesSorted());
    setDoctors(storageService.getDoctors());
    setPatients(storageService.getPatients());
  }, []);

  const filteredQueue = queueEntries.filter(entry => {
    if (selectedStatus && entry.status !== selectedStatus) return false;
    if (selectedDoctor && entry.doctor?.name !== selectedDoctor) return false;
    return true;
  });

  const handleAddToQueue = async () => {
    if (!selectedPatient) {
      alert('Please select a patient');
      return;
    }

    try {
      const patient = patients.find(p => p.id === selectedPatient);
      const doctor = doctors.find(d => d.id === selectedQueueDoctor);
      
      const newQueueEntry: QueueEntry = {
        id: Date.now().toString(),
        queueNumber: 0, // Will be set by storage service
        patient: { fullName: patient?.fullName || 'Unknown Patient' },
        doctor: doctor ? { name: doctor.name } : undefined,
        status: 'WAITING',
        priority: 1, // Default priority
        createdAt: new Date().toISOString(),
      };

      storageService.addQueueEntry(newQueueEntry);
      setQueueEntries(storageService.getQueueEntriesSorted());
      setShowAddModal(false);
      setSelectedPatient('');
      setSelectedQueueDoctor('');
    } catch (error) {
      console.error('Error adding to queue:', error);
      alert('Error adding to queue');
    }
  };

  const handleUpdateStatus = async (entryId: string, newStatus: 'WAITING' | 'WITH_DOCTOR' | 'COMPLETED') => {
    try {
      storageService.updateQueueEntry(entryId, { status: newStatus });
      setQueueEntries(storageService.getQueueEntriesSorted());
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Error updating status');
    }
  };

  const handleAssignDoctor = async (entryId: string, doctorName: string) => {
    try {
      const doctor = doctors.find(d => d.name === doctorName);
      storageService.updateQueueEntry(entryId, { 
        doctor: doctor ? { name: doctor.name } : undefined 
      });
      setQueueEntries(storageService.getQueueEntriesSorted());
    } catch (error) {
      console.error('Error assigning doctor:', error);
      alert('Error assigning doctor');
    }
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-h1 font-semibold text-text mb-2">Queue Management</h1>
          <p className="text-text-muted">Manage patient queue and assignments</p>
        </div>
        <Button 
          onClick={() => setShowAddModal(true)}
          className="bg-primary text-primary-contrast"
        >
          Add to Queue
        </Button>
      </div>

      <Card>
        <div className="flex gap-4 mb-6">
          <div className="flex-1">
            <label className="block text-text-muted text-small mb-2">Status Filter</label>
            <Select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              <option value="">All Status</option>
              <option value="WAITING">Waiting</option>
              <option value="WITH_DOCTOR">With Doctor</option>
              <option value="COMPLETED">Completed</option>
            </Select>
          </div>
          <div className="flex-1">
            <label className="block text-text-muted text-small mb-2">Doctor Filter</label>
            <Select
              value={selectedDoctor}
              onChange={(e) => setSelectedDoctor(e.target.value)}
            >
              <option value="">All Doctors</option>
              {doctors.map((doctor) => (
                <option key={doctor.id} value={doctor.name}>
                  {doctor.name}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div className="overflow-auto border border-border rounded-2xl">
          <table className="w-full">
            <thead className="bg-muted text-text-muted text-[12px]">
              <tr>
                <th className="px-4 py-3 text-left">Queue #</th>
                <th className="px-4 py-3 text-left">Patient</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Doctor</th>
                <th className="px-4 py-3 text-left">Created</th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredQueue.map((entry) => (
                <tr key={entry.id} className="border-b border-border hover:bg-muted/40">
                  <td className="px-4 py-3 text-[14px] text-text font-medium">#{entry.queueNumber}</td>
                  <td className="px-4 py-3 text-[14px] text-text">{entry.patient?.fullName}</td>
                  <td className="px-4 py-3">
                    <Badge status={entry.status as any}>{entry.status}</Badge>
                  </td>
                  <td className="px-4 py-3 text-[14px] text-text">{entry.doctor?.name || 'Unassigned'}</td>
                  <td className="px-4 py-3 text-[14px] text-text">{formatDateTime(entry.createdAt)}</td>
                  <td className="px-4 py-3 text-[14px] text-text">
                    <div className="flex gap-2">
                      {entry.status === 'WAITING' && (
                        <>
                          <Button
                            size="sm"
                            onClick={() => handleUpdateStatus(entry.id, 'WITH_DOCTOR')}
                            className="bg-primary text-white text-xs px-2 py-1"
                          >
                            Start
                          </Button>
                          <Select
                            onChange={(e) => handleAssignDoctor(entry.id, e.target.value)}
                            value={entry.doctor?.name || ''}
                            className="text-xs"
                          >
                            <option value="">Assign Doctor</option>
                            {doctors.map((doctor) => (
                              <option key={doctor.id} value={doctor.name}>
                                {doctor.name}
                              </option>
                            ))}
                          </Select>
                        </>
                      )}
                      {entry.status === 'WITH_DOCTOR' && (
                        <Button
                          size="sm"
                          onClick={() => handleUpdateStatus(entry.id, 'COMPLETED')}
                          className="bg-success text-white text-xs px-2 py-1"
                        >
                          Complete
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Add to Queue Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-surface rounded-2xl border border-border p-6 w-[500px] max-w-[90vw]">
            <h2 className="text-h2 font-semibold text-text mb-4">Add Patient to Queue</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-text-muted text-small mb-2">Patient</label>
                <Select
                  value={selectedPatient}
                  onChange={(e) => setSelectedPatient(e.target.value)}
                  className="w-full"
                >
                  <option value="">Select Patient</option>
                  {patients.map((patient) => (
                    <option key={patient.id} value={patient.id}>
                      {patient.fullName}
                    </option>
                  ))}
                </Select>
              </div>

              <div>
                <label className="block text-text-muted text-small mb-2">Assign Doctor (Optional)</label>
                <Select
                  value={selectedQueueDoctor}
                  onChange={(e) => setSelectedQueueDoctor(e.target.value)}
                  className="w-full"
                >
                  <option value="">No Doctor Assigned</option>
                  {doctors.map((doctor) => (
                    <option key={doctor.id} value={doctor.id}>
                      {doctor.name}
                    </option>
                  ))}
                </Select>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <Button
                onClick={handleAddToQueue}
                className="bg-primary text-primary-contrast flex-1"
                disabled={!selectedPatient}
              >
                Add to Queue
              </Button>
              <Button
                onClick={() => setShowAddModal(false)}
                className="bg-muted text-text flex-1"
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
