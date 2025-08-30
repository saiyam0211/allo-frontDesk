"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppointmentsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const appointment_entity_1 = require("../entities/appointment.entity");
let AppointmentsService = class AppointmentsService {
    appointmentRepository;
    constructor(appointmentRepository) {
        this.appointmentRepository = appointmentRepository;
    }
    async findAll(query) {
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
    async findOne(id) {
        const appointment = await this.appointmentRepository.findOne({
            where: { id },
            relations: ['patient', 'doctor'],
        });
        if (!appointment) {
            throw new common_1.NotFoundException('Appointment not found');
        }
        return appointment;
    }
    async create(createAppointmentDto) {
        const startTime = new Date(createAppointmentDto.startTime);
        const endTime = new Date(createAppointmentDto.endTime);
        if (startTime >= endTime) {
            throw new common_1.BadRequestException('Start time must be before end time');
        }
        await this.checkForOverlaps(createAppointmentDto.doctorId, startTime, endTime);
        const appointment = this.appointmentRepository.create({
            ...createAppointmentDto,
            startTime,
            endTime,
            status: appointment_entity_1.AppointmentStatus.BOOKED,
        });
        return this.appointmentRepository.save(appointment);
    }
    async update(id, updateAppointmentDto) {
        const appointment = await this.findOne(id);
        if (updateAppointmentDto.startTime || updateAppointmentDto.endTime) {
            const startTime = updateAppointmentDto.startTime ? new Date(updateAppointmentDto.startTime) : appointment.startTime;
            const endTime = updateAppointmentDto.endTime ? new Date(updateAppointmentDto.endTime) : appointment.endTime;
            if (startTime >= endTime) {
                throw new common_1.BadRequestException('Start time must be before end time');
            }
            await this.checkForOverlaps(appointment.doctorId, startTime, endTime, id);
        }
        Object.assign(appointment, updateAppointmentDto);
        return this.appointmentRepository.save(appointment);
    }
    async remove(id) {
        const appointment = await this.findOne(id);
        await this.appointmentRepository.remove(appointment);
    }
    async checkForOverlaps(doctorId, startTime, endTime, excludeId) {
        const queryBuilder = this.appointmentRepository
            .createQueryBuilder('appointment')
            .where('appointment.doctorId = :doctorId', { doctorId })
            .andWhere('appointment.status != :canceled', { canceled: appointment_entity_1.AppointmentStatus.CANCELED })
            .andWhere('(appointment.startTime < :endTime AND appointment.endTime > :startTime)', { startTime, endTime });
        if (excludeId) {
            queryBuilder.andWhere('appointment.id != :excludeId', { excludeId });
        }
        const overlappingAppointments = await queryBuilder.getMany();
        if (overlappingAppointments.length > 0) {
            throw new common_1.BadRequestException('Appointment time conflicts with existing appointment');
        }
    }
};
exports.AppointmentsService = AppointmentsService;
exports.AppointmentsService = AppointmentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(appointment_entity_1.Appointment)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], AppointmentsService);
//# sourceMappingURL=appointments.service.js.map