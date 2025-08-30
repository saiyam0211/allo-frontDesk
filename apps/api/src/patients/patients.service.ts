import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Patient } from '../entities/patient.entity';
import { CreatePatientDto, UpdatePatientDto, PatientQueryDto } from '../dto/patient.dto';

@Injectable()
export class PatientsService {
  constructor(
    @InjectRepository(Patient)
    private patientRepository: Repository<Patient>,
  ) {}

  async findAll(query: PatientQueryDto): Promise<Patient[]> {
    const queryBuilder = this.patientRepository.createQueryBuilder('patient');

    if (query.q) {
      queryBuilder.andWhere(
        '(patient.fullName LIKE :search OR patient.phone LIKE :search)',
        { search: `%${query.q}%` }
      );
    }

    return queryBuilder.getMany();
  }

  async findOne(id: string): Promise<Patient> {
    const patient = await this.patientRepository.findOne({ where: { id } });
    if (!patient) {
      throw new NotFoundException('Patient not found');
    }
    return patient;
  }

  async create(createPatientDto: CreatePatientDto): Promise<Patient> {
    const patient = this.patientRepository.create({
      ...createPatientDto,
      dob: new Date(createPatientDto.dob),
    });
    return this.patientRepository.save(patient);
  }

  async update(id: string, updatePatientDto: UpdatePatientDto): Promise<Patient> {
    const patient = await this.findOne(id);
    
    const updateData: any = { ...updatePatientDto };
    if (updatePatientDto.dob) {
      updateData.dob = new Date(updatePatientDto.dob);
    }
    
    Object.assign(patient, updateData);
    return this.patientRepository.save(patient);
  }
}
