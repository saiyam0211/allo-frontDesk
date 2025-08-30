import { PatientsService } from './patients.service';
import { CreatePatientDto, UpdatePatientDto, PatientQueryDto } from '../dto/patient.dto';
import { Patient } from '../entities/patient.entity';
export declare class PatientsController {
    private readonly patientsService;
    constructor(patientsService: PatientsService);
    findAll(query: PatientQueryDto): Promise<Patient[]>;
    findOne(id: string): Promise<Patient>;
    create(createPatientDto: CreatePatientDto): Promise<Patient>;
    update(id: string, updatePatientDto: UpdatePatientDto): Promise<Patient>;
}
//# sourceMappingURL=patients.controller.d.ts.map