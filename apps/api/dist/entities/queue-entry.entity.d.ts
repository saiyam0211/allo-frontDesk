import { Patient } from './patient.entity';
import { Doctor } from './doctor.entity';
export declare enum QueueStatus {
    WAITING = "WAITING",
    WITH_DOCTOR = "WITH_DOCTOR",
    COMPLETED = "COMPLETED"
}
export declare class QueueEntry {
    id: string;
    queueNumber: number;
    patientId: string;
    doctorId: string | null;
    status: QueueStatus;
    priority: number;
    createdAt: Date;
    completedAt: Date | null;
    patient: Patient;
    doctor: Doctor | null;
}
//# sourceMappingURL=queue-entry.entity.d.ts.map