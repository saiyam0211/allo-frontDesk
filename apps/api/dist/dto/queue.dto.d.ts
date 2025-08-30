import { QueueStatus } from '../entities/queue-entry.entity';
export declare class CreateQueueEntryDto {
    patientId: string;
    doctorId?: string;
    priority?: number;
}
export declare class UpdateQueueStatusDto {
    status: QueueStatus;
}
export declare class AssignDoctorDto {
    doctorId: string;
}
export declare class QueueQueryDto {
    status?: QueueStatus;
    doctorId?: string;
}
//# sourceMappingURL=queue.dto.d.ts.map