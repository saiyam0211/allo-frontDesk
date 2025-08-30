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
exports.QueueService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const queue_entry_entity_1 = require("../entities/queue-entry.entity");
let QueueService = class QueueService {
    queueRepository;
    constructor(queueRepository) {
        this.queueRepository = queueRepository;
    }
    async findAll(query) {
        const queryBuilder = this.queueRepository
            .createQueryBuilder('queue')
            .leftJoinAndSelect('queue.patient', 'patient')
            .leftJoinAndSelect('queue.doctor', 'doctor')
            .orderBy('queue.priority', 'DESC')
            .addOrderBy('queue.createdAt', 'ASC');
        if (query.status) {
            queryBuilder.andWhere('queue.status = :status', { status: query.status });
        }
        if (query.doctorId) {
            queryBuilder.andWhere('queue.doctorId = :doctorId', { doctorId: query.doctorId });
        }
        return queryBuilder.getMany();
    }
    async findOne(id) {
        const queueEntry = await this.queueRepository.findOne({
            where: { id },
            relations: ['patient', 'doctor'],
        });
        if (!queueEntry) {
            throw new common_1.NotFoundException('Queue entry not found');
        }
        return queueEntry;
    }
    async create(createQueueEntryDto) {
        const queueNumber = await this.generateQueueNumber();
        const queueEntry = this.queueRepository.create({
            ...createQueueEntryDto,
            queueNumber,
            status: queue_entry_entity_1.QueueStatus.WAITING,
        });
        return this.queueRepository.save(queueEntry);
    }
    async updateStatus(id, updateStatusDto) {
        const queueEntry = await this.findOne(id);
        if (updateStatusDto.status === queue_entry_entity_1.QueueStatus.COMPLETED) {
            queueEntry.completedAt = new Date();
        }
        queueEntry.status = updateStatusDto.status;
        return this.queueRepository.save(queueEntry);
    }
    async assignDoctor(id, assignDoctorDto) {
        const queueEntry = await this.findOne(id);
        queueEntry.doctorId = assignDoctorDto.doctorId;
        return this.queueRepository.save(queueEntry);
    }
    async generateQueueNumber() {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const lastEntry = await this.queueRepository.findOne({
            where: {
                createdAt: {
                    $gte: today,
                    $lt: tomorrow,
                },
            },
            order: { queueNumber: 'DESC' },
        });
        return lastEntry ? lastEntry.queueNumber + 1 : 1;
    }
};
exports.QueueService = QueueService;
exports.QueueService = QueueService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(queue_entry_entity_1.QueueEntry)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], QueueService);
//# sourceMappingURL=queue.service.js.map