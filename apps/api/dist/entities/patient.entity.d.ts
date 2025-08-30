import { QueueEntry } from './queue-entry.entity';
import { Appointment } from './appointment.entity';
export declare class Patient {
    id: string;
    fullName: string;
    phone: string;
    dob: Date;
    notes: string | null;
    queueEntries: QueueEntry[];
    appointments: Appointment[];
}
//# sourceMappingURL=patient.entity.d.ts.map