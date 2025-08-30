import { AppointmentStatus } from '../entities/appointment.entity';
export declare class CreateAppointmentDto {
    patientId: string;
    doctorId: string;
    startTime: string;
    endTime: string;
    notes?: string;
}
export declare class UpdateAppointmentDto {
    startTime?: string;
    endTime?: string;
    status?: AppointmentStatus;
    notes?: string;
}
export declare class AppointmentQueryDto {
    doctorId?: string;
    patientId?: string;
    from?: string;
    to?: string;
    status?: AppointmentStatus;
}
//# sourceMappingURL=appointment.dto.d.ts.map