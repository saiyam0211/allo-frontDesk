import { DoctorsService } from './doctors.service';
import { CreateDoctorDto, UpdateDoctorDto, DoctorQueryDto } from '../dto/doctor.dto';
import { Doctor } from '../entities/doctor.entity';
export declare class DoctorsController {
    private readonly doctorsService;
    constructor(doctorsService: DoctorsService);
    findAll(query: DoctorQueryDto): Promise<Doctor[]>;
    findOne(id: string): Promise<Doctor>;
    create(createDoctorDto: CreateDoctorDto): Promise<Doctor>;
    update(id: string, updateDoctorDto: UpdateDoctorDto): Promise<Doctor>;
    remove(id: string): Promise<void>;
    getAvailableSlots(id: string, date: string): Promise<string[]>;
}
//# sourceMappingURL=doctors.controller.d.ts.map