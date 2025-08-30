import { Gender } from '../entities/doctor.entity';
export declare class CreateDoctorDto {
    name: string;
    specialization: string;
    gender: Gender;
    location: string;
    availability: Record<string, string[][]>;
}
export declare class UpdateDoctorDto {
    name?: string;
    specialization?: string;
    gender?: Gender;
    location?: string;
    availability?: Record<string, string[][]>;
}
export declare class DoctorQueryDto {
    specialization?: string;
    location?: string;
    availableAt?: string;
}
//# sourceMappingURL=doctor.dto.d.ts.map