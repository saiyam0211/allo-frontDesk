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
exports.DoctorsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const doctor_entity_1 = require("../entities/doctor.entity");
let DoctorsService = class DoctorsService {
    doctorRepository;
    constructor(doctorRepository) {
        this.doctorRepository = doctorRepository;
    }
    async findAll(query) {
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
    async findOne(id) {
        const doctor = await this.doctorRepository.findOne({ where: { id } });
        if (!doctor) {
            throw new common_1.NotFoundException('Doctor not found');
        }
        return doctor;
    }
    async create(createDoctorDto) {
        const doctor = this.doctorRepository.create(createDoctorDto);
        return this.doctorRepository.save(doctor);
    }
    async update(id, updateDoctorDto) {
        const doctor = await this.findOne(id);
        Object.assign(doctor, updateDoctorDto);
        return this.doctorRepository.save(doctor);
    }
    async remove(id) {
        const doctor = await this.findOne(id);
        await this.doctorRepository.remove(doctor);
    }
    async getAvailableSlots(doctorId, date) {
        const doctor = await this.findOne(doctorId);
        const targetDate = new Date(date);
        const dayOfWeek = targetDate.toLocaleDateString('en-US', { weekday: 'short' });
        const availability = doctor.availability[dayOfWeek];
        if (!availability) {
            return [];
        }
        const slots = [];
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
};
exports.DoctorsService = DoctorsService;
exports.DoctorsService = DoctorsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(doctor_entity_1.Doctor)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], DoctorsService);
//# sourceMappingURL=doctors.service.js.map