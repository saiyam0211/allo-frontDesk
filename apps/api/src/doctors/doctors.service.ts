import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Doctor, Gender } from '../entities/doctor.entity';
import { CreateDoctorDto, UpdateDoctorDto, DoctorQueryDto } from '../dto/doctor.dto';

@Injectable()
export class DoctorsService {
  constructor(
    @InjectRepository(Doctor)
    private doctorRepository: Repository<Doctor>,
  ) {}

  async findAll(query: DoctorQueryDto): Promise<Doctor[]> {
    const queryBuilder = this.doctorRepository.createQueryBuilder('doctor');

    if (query.specialization) {
      queryBuilder.andWhere('doctor.specialization = :specialization', {
        specialization: query.specialization,
      });
    }

    if (query.location) {
      queryBuilder.andWhere('doctor.location = :location', {
        location: query.location,
      });
    }

    if (query.availableAt) {
      const date = new Date(query.availableAt);
      const dayOfWeek = date.toLocaleDateString('en-US', { weekday: 'short' });
      queryBuilder.andWhere('JSON_EXTRACT(doctor.availability, :dayKey) IS NOT NULL', {
        dayKey: `$.${dayOfWeek}`,
      });
    }

    return queryBuilder.getMany();
  }

  async findOne(id: string): Promise<Doctor> {
    const doctor = await this.doctorRepository.findOne({ where: { id } });
    if (!doctor) {
      throw new NotFoundException('Doctor not found');
    }
    return doctor;
  }

  async create(createDoctorDto: CreateDoctorDto): Promise<Doctor> {
    const doctor = this.doctorRepository.create(createDoctorDto);
    return this.doctorRepository.save(doctor);
  }

  async update(id: string, updateDoctorDto: UpdateDoctorDto): Promise<Doctor> {
    const doctor = await this.findOne(id);
    Object.assign(doctor, updateDoctorDto);
    return this.doctorRepository.save(doctor);
  }

  async remove(id: string): Promise<void> {
    const doctor = await this.findOne(id);
    await this.doctorRepository.remove(doctor);
  }

  async getAvailableSlots(doctorId: string, date: string): Promise<string[]> {
    const doctor = await this.findOne(doctorId);
    const targetDate = new Date(date);
    const dayOfWeek = targetDate.toLocaleDateString('en-US', { weekday: 'short' });
    
    const availability = doctor.availability[dayOfWeek];
    if (!availability) {
      return [];
    }

    const slots: string[] = [];
    availability.forEach(([start, end]) => {
      const startTime = new Date(`${date}T${start}`);
      const endTime = new Date(`${date}T${end}`);
      
      while (startTime < endTime) {
        slots.push(startTime.toTimeString().slice(0, 5));
        startTime.setMinutes(startTime.getMinutes() + 30);
      }
    });

    return slots;
  }
}
