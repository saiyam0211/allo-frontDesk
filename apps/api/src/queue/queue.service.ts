import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QueueEntry, QueueStatus } from '../entities/queue-entry.entity';
import { CreateQueueEntryDto, UpdateQueueStatusDto, AssignDoctorDto, QueueQueryDto } from '../dto/queue.dto';

@Injectable()
export class QueueService {
  constructor(
    @InjectRepository(QueueEntry)
    private queueRepository: Repository<QueueEntry>,
  ) {}

  async findAll(query: QueueQueryDto): Promise<QueueEntry[]> {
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

  async findOne(id: string): Promise<QueueEntry> {
    const queueEntry = await this.queueRepository.findOne({
      where: { id },
      relations: ['patient', 'doctor'],
    });
    if (!queueEntry) {
      throw new NotFoundException('Queue entry not found');
    }
    return queueEntry;
  }

  async create(createQueueEntryDto: CreateQueueEntryDto): Promise<QueueEntry> {
    const queueNumber = await this.generateQueueNumber();
    
    const queueEntry = this.queueRepository.create({
      ...createQueueEntryDto,
      queueNumber,
      status: QueueStatus.WAITING,
    });

    return this.queueRepository.save(queueEntry);
  }

  async updateStatus(id: string, updateStatusDto: UpdateQueueStatusDto): Promise<QueueEntry> {
    const queueEntry = await this.findOne(id);
    
    if (updateStatusDto.status === QueueStatus.COMPLETED) {
      queueEntry.completedAt = new Date();
    }
    
    queueEntry.status = updateStatusDto.status;
    return this.queueRepository.save(queueEntry);
  }

  async assignDoctor(id: string, assignDoctorDto: AssignDoctorDto): Promise<QueueEntry> {
    const queueEntry = await this.findOne(id);
    queueEntry.doctorId = assignDoctorDto.doctorId;
    return this.queueRepository.save(queueEntry);
  }

  private async generateQueueNumber(): Promise<number> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const lastEntry = await this.queueRepository.findOne({
      where: {
        createdAt: {
          $gte: today,
          $lt: tomorrow,
        } as any,
      },
      order: { queueNumber: 'DESC' },
    });

    return lastEntry ? lastEntry.queueNumber + 1 : 1;
  }
}
