import { Repository } from 'typeorm';
import { Doctor } from '../entities/doctor.entity';
import { CreateDoctorDto, UpdateDoctorDto, DoctorQueryDto } from '../dto/doctor.dto';
export declare class DoctorsService {
    private doctorRepository;
    constructor(doctorRepository: Repository<Doctor>);
    findAll(query: DoctorQueryDto): Promise<Doctor[]>;
    findOne(id: string): Promise<Doctor>;
    create(createDoctorDto: CreateDoctorDto): Promise<Doctor>;
    update(id: string, updateDoctorDto: UpdateDoctorDto): Promise<Doctor>;
    remove(id: string): Promise<void>;
    getAvailableSlots(doctorId: string, date: string): Promise<string[]>;
}
//# sourceMappingURL=doctors.service.d.ts.map