import { Patient } from './patient.entity';
import { Doctor } from './doctor.entity';
export declare enum AppointmentStatus {
    BOOKED = "BOOKED",
    COMPLETED = "COMPLETED",
    CANCELED = "CANCELED"
}
export declare class Appointment {
    id: string;
    patientId: string;
    doctorId: string;
    startTime: Date;
    endTime: Date;
    status: AppointmentStatus;
    notes: string | null;
    patient: Patient;
    doctor: Doctor;
}
//# sourceMappingURL=appointment.entity.d.ts.map