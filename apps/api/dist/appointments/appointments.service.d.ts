import { Repository } from 'typeorm';
import { Appointment } from '../entities/appointment.entity';
import { CreateAppointmentDto, UpdateAppointmentDto, AppointmentQueryDto } from '../dto/appointment.dto';
export declare class AppointmentsService {
    private appointmentRepository;
    constructor(appointmentRepository: Repository<Appointment>);
    findAll(query: AppointmentQueryDto): Promise<Appointment[]>;
    findOne(id: string): Promise<Appointment>;
    create(createAppointmentDto: CreateAppointmentDto): Promise<Appointment>;
    update(id: string, updateAppointmentDto: UpdateAppointmentDto): Promise<Appointment>;
    remove(id: string): Promise<void>;
    private checkForOverlaps;
}
//# sourceMappingURL=appointments.service.d.ts.map