'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Doctor } from '@/types';
import { storageService } from '@/lib/storage';

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    specialization: '',
    gender: 'MALE' as 'MALE' | 'FEMALE' | 'OTHER',
    location: '',
    availability: {} as Record<string, string[][]>,
  });

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  useEffect(() => {
    // Load doctors from storage
    setDoctors(storageService.getDoctors());
  }, []);

  const handleSubmit = async () => {
    if (!formData.name || !formData.specialization) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      if (editingDoctor) {
        // Update existing doctor
        const updatedDoctor = { ...editingDoctor, ...formData };
        storageService.updateDoctor(editingDoctor.id, formData);
        setDoctors(storageService.getDoctors());
      } else {
        // Create new doctor
        const newDoctor: Doctor = {
          id: Date.now().toString(),
          ...formData,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        storageService.addDoctor(newDoctor);
        setDoctors(storageService.getDoctors());
      }

      setShowModal(false);
      setEditingDoctor(null);
      resetForm();
    } catch (error) {
      console.error('Error saving doctor:', error);
      alert('Error saving doctor');
    }
  };

  const handleEdit = (doctor: Doctor) => {
    setEditingDoctor(doctor);
    setFormData({
      name: doctor.name,
      specialization: doctor.specialization,
      gender: doctor.gender,
      location: doctor.location,
      availability: doctor.availability,
    });
    setShowModal(true);
  };

  const handleDelete = async (doctorId: string) => {
    if (!confirm('Are you sure you want to delete this doctor?')) {
      return;
    }

    try {
      storageService.deleteDoctor(doctorId);
      setDoctors(storageService.getDoctors());
    } catch (error) {
      console.error('Error deleting doctor:', error);
      alert('Error deleting doctor');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      specialization: '',
      gender: 'MALE',
      location: '',
      availability: {},
    });
  };

  const openCreateModal = () => {
    setEditingDoctor(null);
    resetForm();
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingDoctor(null);
    resetForm();
  };

  const updateAvailability = (day: string, timeRanges: string[][]) => {
    setFormData(prev => ({
      ...prev,
      availability: {
        ...prev.availability,
        [day]: timeRanges,
      },
    }));
  };

  const addTimeRange = (day: string) => {
    const currentRanges = formData.availability[day] || [];
    updateAvailability(day, [...currentRanges, ['09:00', '10:00']]);
  };

  const removeTimeRange = (day: string, index: number) => {
    const currentRanges = formData.availability[day] || [];
    const newRanges = currentRanges.filter((_, i) => i !== index);
    updateAvailability(day, newRanges);
  };

  const updateTimeRange = (day: string, index: number, field: 0 | 1, value: string) => {
    const currentRanges = formData.availability[day] || [];
    const newRanges = [...currentRanges];
    newRanges[index][field] = value;
    updateAvailability(day, newRanges);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-h1 font-semibold text-text">Doctors</h1>
        <Button 
          onClick={openCreateModal}
          className="bg-primary text-primary-contrast"
        >
          Add Doctor
        </Button>
      </div>

      {/* Doctors Table */}
      <Card className="p-4">
        <div className="overflow-auto border border-border rounded-2xl">
          <table className="w-full">
            <thead className="bg-muted text-text-muted text-[12px]">
              <tr>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Specialization</th>
                <th className="px-4 py-3 text-left">Gender</th>
                <th className="px-4 py-3 text-left">Location</th>
                <th className="px-4 py-3 text-left">Availability</th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {doctors.map((doctor) => (
                <tr key={doctor.id} className="border-b border-border hover:bg-muted/40">
                  <td className="px-4 py-3 text-[14px] text-text">
                    {doctor.name}
                  </td>
                  <td className="px-4 py-3 text-[14px] text-text">
                    {doctor.specialization}
                  </td>
                  <td className="px-4 py-3">
                    <Badge>
                      {doctor.gender}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-[14px] text-text">
                    {doctor.location}
                  </td>
                  <td className="px-4 py-3 text-[14px] text-text">
                    <div className="space-y-1">
                      {Object.entries(doctor.availability).map(([day, ranges]) => (
                        <div key={day} className="text-xs">
                          <span className="text-text-muted">{day}:</span>
                          {ranges.map((range, i) => (
                            <span key={i} className="ml-1">
                              {range[0]}-{range[1]}
                              {i < ranges.length - 1 ? ', ' : ''}
                            </span>
                          ))}
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[14px] text-text">
                    <div className="flex space-x-2">
                      <Button
                        onClick={() => handleEdit(doctor)}
                        className="bg-primary text-white text-xs px-2 py-1"
                      >
                        Edit
                      </Button>
                      <Button
                        onClick={() => handleDelete(doctor.id)}
                        className="bg-danger text-white text-xs px-2 py-1"
                      >
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Doctor Form Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-surface rounded-2xl border border-border p-6 w-[600px] max-w-[90vw] mx-auto max-h-[90vh] overflow-y-auto">
            <h2 className="text-h2 font-semibold text-text mb-4">
              {editingDoctor ? 'Edit Doctor' : 'Add Doctor'}
            </h2>
            
            <div className="space-y-4">
              <Input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="bg-muted/60 border border-border"
                placeholder="Doctor Name"
              />

              <Input
                type="text"
                value={formData.specialization}
                onChange={(e) => setFormData(prev => ({ ...prev, specialization: e.target.value }))}
                className="bg-muted/60 border border-border"
                placeholder="Specialization"
              />

              <Select
                value={formData.gender}
                onChange={(e) => setFormData(prev => ({ ...prev, gender: e.target.value as 'MALE' | 'FEMALE' | 'OTHER' }))}
                className="bg-muted/60 border border-border"
              >
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
                <option value="OTHER">Other</option>
              </Select>

              <Input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                className="bg-muted/60 border border-border"
                placeholder="Location"
              />

              {/* Availability Section */}
              <div className="space-y-3">
                <h3 className="text-h3 font-medium text-text">Availability</h3>
                {days.map(day => (
                  <div key={day} className="border border-border rounded-lg p-3">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-text font-medium">{day}</span>
                      <Button
                        onClick={() => addTimeRange(day)}
                        className="bg-primary text-white text-xs px-2 py-1"
                      >
                        Add Time
                      </Button>
                    </div>
                    {(formData.availability[day] || []).map((range, index) => (
                      <div key={index} className="flex items-center space-x-2 mb-2">
                        <Input
                          type="time"
                          value={range[0]}
                          onChange={(e) => updateTimeRange(day, index, 0, e.target.value)}
                          className="bg-muted/60 border border-border text-xs"
                        />
                        <span className="text-text-muted">to</span>
                        <Input
                          type="time"
                          value={range[1]}
                          onChange={(e) => updateTimeRange(day, index, 1, e.target.value)}
                          className="bg-muted/60 border border-border text-xs"
                        />
                        <Button
                          onClick={() => removeTimeRange(day, index)}
                          className="bg-danger text-white text-xs px-2 py-1"
                        >
                          Remove
                        </Button>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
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
                {editingDoctor ? 'Update Doctor' : 'Add Doctor'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
