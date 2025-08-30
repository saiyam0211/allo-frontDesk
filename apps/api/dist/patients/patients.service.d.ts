import { Repository } from 'typeorm';
import { Patient } from '../entities/patient.entity';
import { CreatePatientDto, UpdatePatientDto, PatientQueryDto } from '../dto/patient.dto';
export declare class PatientsService {
    private patientRepository;
    constructor(patientRepository: Repository<Patient>);
    findAll(query: PatientQueryDto): Promise<Patient[]>;
    findOne(id: string): Promise<Patient>;
    create(createPatientDto: CreatePatientDto): Promise<Patient>;
    update(id: string, updatePatientDto: UpdatePatientDto): Promise<Patient>;
}
//# sourceMappingURL=patients.service.d.ts.map