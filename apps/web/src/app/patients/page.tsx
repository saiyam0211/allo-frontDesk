'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Modal } from '@/components/ui/modal';
import { DatePicker } from '@/components/ui/date-picker';
import { Patient } from '@/types';
import { storageService } from '@/lib/storage';

export default function PatientsPage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [filteredPatients, setFilteredPatients] = useState<Patient[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);
  const [dobPickerOpen, setDobPickerOpen] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    dob: '',
    notes: '',
  });

  useEffect(() => {
    // Load patients from storage
    setPatients(storageService.getPatients());
  }, []);

  useEffect(() => {
    const filtered = patients.filter(patient =>
      patient.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.phone.includes(searchQuery)
    );
    setFilteredPatients(filtered);
  }, [patients, searchQuery]);

  const handleSubmit = async () => {
    if (!formData.fullName || !formData.phone) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      if (editingPatient) {
        // Update existing patient
        storageService.updatePatient(editingPatient.id, formData);
        setPatients(storageService.getPatients());
      } else {
        // Create new patient
        const newPatient: Patient = {
          id: Date.now().toString(),
          ...formData,
        };
        storageService.addPatient(newPatient);
        setPatients(storageService.getPatients());
      }

      setShowModal(false);
      setEditingPatient(null);
      resetForm();
    } catch (error) {
      console.error('Error saving patient:', error);
      alert('Error saving patient');
    }
  };

  const handleEdit = (patient: Patient) => {
    setEditingPatient(patient);
    setFormData({
      fullName: patient.fullName,
      phone: patient.phone,
      dob: patient.dob || '',
      notes: patient.notes || '',
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({
      fullName: '',
      phone: '',
      dob: '',
      notes: '',
    });
  };

  const openCreateModal = () => {
    setEditingPatient(null);
    resetForm();
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingPatient(null);
    resetForm();
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-h1 font-semibold text-text">Patients</h1>
        <Button 
          onClick={openCreateModal}
          className="bg-primary text-primary-contrast"
        >
          Add Patient
        </Button>
      </div>

      {/* Search */}
      <Card className="p-4">
        <Input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="bg-muted/60 border border-border"
          placeholder="Search patients by name or phone..."
        />
      </Card>

      {/* Patients Table */}
      <Card className="p-4">
        <div className="overflow-auto border border-border rounded-2xl">
          <table className="w-full">
            <thead className="bg-muted text-text-muted text-[12px]">
              <tr>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Phone</th>
                <th className="px-4 py-3 text-left">Date of Birth</th>
                <th className="px-4 py-3 text-left">Notes</th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient) => (
                <tr key={patient.id} className="border-b border-border hover:bg-muted/40">
                  <td className="px-4 py-3 text-[14px] text-text">
                    {patient.fullName}
                  </td>
                  <td className="px-4 py-3 text-[14px] text-text">
                    {patient.phone}
                  </td>
                  <td className="px-4 py-3 text-[14px] text-text">
                    {formatDate(patient.dob || '')}
                  </td>
                  <td className="px-4 py-3 text-[14px] text-text">
                    <div className="max-w-xs truncate" title={patient.notes}>
                      {patient.notes || '-'}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[14px] text-text">
                    <Button
                      onClick={() => handleEdit(patient)}
                      className="bg-primary text-white text-xs px-2 py-1"
                    >
                      Edit
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Patient Form Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center">
          <div className="bg-surface rounded-2xl border border-border p-6 w-[520px] max-w-[90vw] mx-auto">
            <h2 className="text-h2 font-semibold text-text mb-4">
              {editingPatient ? 'Edit Patient' : 'Add Patient'}
            </h2>
            
            <div className="space-y-4">
              <Input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                className="bg-muted/60 border border-border"
                placeholder="Full Name"
              />

              <Input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                className="bg-muted/60 border border-border"
                placeholder="Phone Number"
              />

              <div>
                <Button variant="ghost" onClick={() => setDobPickerOpen(true)} className="justify-start h-10 w-full">
                  {formData.dob ? new Date(formData.dob).toISOString().slice(0,10) : 'Date of Birth'}
                </Button>
              </div>

              <textarea
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                className="w-full bg-muted/60 border border-border rounded-xl px-3 py-2 text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Notes (optional)"
                rows={3}
              />
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <Button
                onClick={closeModal}
                className="bg-transparent text-text border-border hover:bg-muted"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSubmit}
                className="bg-primary text-primary-contrast"
              >
                {editingPatient ? 'Update Patient' : 'Add Patient'}
              </Button>
            </div>
          </div>
        </div>
      )}

      <Modal open={dobPickerOpen} onClose={() => setDobPickerOpen(false)}>
        <h3 className="text-h3 text-text mb-4">Select Date of Birth</h3>
        <DatePicker initial={formData.dob} onSelect={(d) => { setFormData(prev => ({ ...prev, dob: d })); setDobPickerOpen(false); }} />
      </Modal>
    </div>
  );
}
