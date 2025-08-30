import { QueueEntry } from './queue-entry.entity';
import { Appointment } from './appointment.entity';
export declare enum Gender {
    MALE = "MALE",
    FEMALE = "FEMALE",
    OTHER = "OTHER"
}
export declare class Doctor {
    id: string;
    name: string;
    specialization: string;
    gender: Gender;
    location: string;
    availability: Record<string, string[][]>;
    createdAt: Date;
    updatedAt: Date;
    queueEntries: QueueEntry[];
    appointments: Appointment[];
}
//# sourceMappingURL=doctor.entity.d.ts.map