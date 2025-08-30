import { AppointmentsService } from './appointments.service';
import { CreateAppointmentDto, UpdateAppointmentDto, AppointmentQueryDto } from '../dto/appointment.dto';
import { Appointment } from '../entities/appointment.entity';
export declare class AppointmentsController {
    private readonly appointmentsService;
    constructor(appointmentsService: AppointmentsService);
    findAll(query: AppointmentQueryDto): Promise<Appointment[]>;
    findOne(id: string): Promise<Appointment>;
    create(createAppointmentDto: CreateAppointmentDto): Promise<Appointment>;
    update(id: string, updateAppointmentDto: UpdateAppointmentDto): Promise<Appointment>;
    remove(id: string): Promise<void>;
}
//# sourceMappingURL=appointments.controller.d.ts.map