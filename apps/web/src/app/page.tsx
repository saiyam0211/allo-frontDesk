'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/lib/utils';
import { storageService } from '@/lib/storage';

export default function DashboardPage() {
  const [queueEntries, setQueueEntries] = useState<any[]>([]);
  const [appointments, setAppointments] = useState<any[]>([]);

  useEffect(() => {
    // Load data from storage
    setQueueEntries(storageService.getQueueEntries());
    setAppointments(storageService.getAppointments());
  }, []);

  const waitingCount = queueEntries?.filter(q => q.status === 'WAITING').length || 0;
  const withDoctorCount = queueEntries?.filter(q => q.status === 'WITH_DOCTOR').length || 0;
  const todayAppointments = appointments?.filter(a => {
    const today = new Date().toDateString();
    const appointmentDate = new Date(a.startTime).toDateString();
    return today === appointmentDate && a.status === 'BOOKED';
  }).length || 0;

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-h1 font-semibold text-text mb-2">Dashboard</h1>
        <p className="text-text-muted">Overview of clinic operations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="text-center">
            <h3 className="text-h3 font-medium text-text mb-2">Waiting</h3>
            <p className="text-3xl font-bold text-warning">{waitingCount}</p>
            <p className="text-text-muted text-small">Patients in queue</p>
          </div>
        </Card>

        <Card>
          <div className="text-center">
            <h3 className="text-h3 font-medium text-text mb-2">With Doctor</h3>
            <p className="text-3xl font-bold text-primary">{withDoctorCount}</p>
            <p className="text-text-muted text-small">Currently being seen</p>
          </div>
        </Card>

        <Card>
          <div className="text-center">
            <h3 className="text-h3 font-medium text-text mb-2">Today's Appointments</h3>
            <p className="text-3xl font-bold text-success">{todayAppointments}</p>
            <p className="text-text-muted text-small">Scheduled for today</p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-h3 font-medium text-text mb-4">Recent Queue</h3>
          <div className="space-y-3">
            {queueEntries?.slice(0, 5).map((entry) => (
              <div key={entry.id} className="flex items-center justify-between p-3 bg-muted/40 rounded-lg">
                <div>
                  <p className="font-medium text-text">#{entry.queueNumber}</p>
                  <p className="text-text-muted text-small">{entry.patient?.fullName}</p>
                </div>
                <Badge status={entry.status as any}>{entry.status}</Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="text-h3 font-medium text-text mb-4">Today's Appointments</h3>
          <div className="space-y-3">
            {appointments?.filter(a => {
              const today = new Date().toDateString();
              const appointmentDate = new Date(a.startTime).toDateString();
              return today === appointmentDate;
            }).slice(0, 5).map((appointment) => (
              <div key={appointment.id} className="flex items-center justify-between p-3 bg-muted/40 rounded-lg">
                <div>
                  <p className="font-medium text-text">{appointment.patient?.fullName}</p>
                  <p className="text-text-muted text-small">
                    {formatDate(appointment.startTime, 'HH:mm')} - {appointment.doctor?.name}
                  </p>
                </div>
                <Badge status={appointment.status as any}>{appointment.status}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
