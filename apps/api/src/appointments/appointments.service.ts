import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Appointment, AppointmentStatus } from '../entities/appointment.entity';
import { CreateAppointmentDto, UpdateAppointmentDto, AppointmentQueryDto } from '../dto/appointment.dto';

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment)
    private appointmentRepository: Repository<Appointment>,
  ) {}

  async findAll(query: AppointmentQueryDto): Promise<Appointment[]> {
    const queryBuilder = this.appointmentRepository
      .createQueryBuilder('appointment')
      .leftJoinAndSelect('appointment.patient', 'patient')
      .leftJoinAndSelect('appointment.doctor', 'doctor')
      .orderBy('appointment.startTime', 'ASC');

    if (query.doctorId) {
      queryBuilder.andWhere('appointment.doctorId = :doctorId', { doctorId: query.doctorId });
    }

    if (query.patientId) {
      queryBuilder.andWhere('appointment.patientId = :patientId', { patientId: query.patientId });
    }

    if (query.from) {
      queryBuilder.andWhere('appointment.startTime >= :from', { from: new Date(query.from) });
    }

    if (query.to) {
      queryBuilder.andWhere('appointment.startTime <= :to', { to: new Date(query.to) });
    }

    if (query.status) {
      queryBuilder.andWhere('appointment.status = :status', { status: query.status });
    }

    return queryBuilder.getMany();
  }

  async findOne(id: string): Promise<Appointment> {
    const appointment = await this.appointmentRepository.findOne({
      where: { id },
      relations: ['patient', 'doctor'],
    });
    if (!appointment) {
      throw new NotFoundException('Appointment not found');
    }
    return appointment;
  }

  async create(createAppointmentDto: CreateAppointmentDto): Promise<Appointment> {
    const startTime = new Date(createAppointmentDto.startTime);
    const endTime = new Date(createAppointmentDto.endTime);

    if (startTime >= endTime) {
      throw new BadRequestException('Start time must be before end time');
    }

    await this.checkForOverlaps(createAppointmentDto.doctorId, startTime, endTime);

    const appointment = this.appointmentRepository.create({
      ...createAppointmentDto,
      startTime,
      endTime,
      status: AppointmentStatus.BOOKED,
    });

    return this.appointmentRepository.save(appointment);
  }

  async update(id: string, updateAppointmentDto: UpdateAppointmentDto): Promise<Appointment> {
    const appointment = await this.findOne(id);

    if (updateAppointmentDto.startTime || updateAppointmentDto.endTime) {
      const startTime = updateAppointmentDto.startTime ? new Date(updateAppointmentDto.startTime) : appointment.startTime;
      const endTime = updateAppointmentDto.endTime ? new Date(updateAppointmentDto.endTime) : appointment.endTime;

      if (startTime >= endTime) {
        throw new BadRequestException('Start time must be before end time');
      }

      await this.checkForOverlaps(appointment.doctorId, startTime, endTime, id);
    }

    Object.assign(appointment, updateAppointmentDto);
    return this.appointmentRepository.save(appointment);
  }

  async remove(id: string): Promise<void> {
    const appointment = await this.findOne(id);
    await this.appointmentRepository.remove(appointment);
  }

  private async checkForOverlaps(doctorId: string, startTime: Date, endTime: Date, excludeId?: string): Promise<void> {
    const queryBuilder = this.appointmentRepository
      .createQueryBuilder('appointment')
      .where('appointment.doctorId = :doctorId', { doctorId })
      .andWhere('appointment.status != :canceled', { canceled: AppointmentStatus.CANCELED })
      .andWhere(
        '(appointment.startTime < :endTime AND appointment.endTime > :startTime)',
        { startTime, endTime }
      );

    if (excludeId) {
      queryBuilder.andWhere('appointment.id != :excludeId', { excludeId });
    }

    const overlappingAppointments = await queryBuilder.getMany();

    if (overlappingAppointments.length > 0) {
      throw new BadRequestException('Appointment time conflicts with existing appointment');
    }
  }
}
