import { Repository } from 'typeorm';
import { QueueEntry } from '../entities/queue-entry.entity';
import { CreateQueueEntryDto, UpdateQueueStatusDto, AssignDoctorDto, QueueQueryDto } from '../dto/queue.dto';
export declare class QueueService {
    private queueRepository;
    constructor(queueRepository: Repository<QueueEntry>);
    findAll(query: QueueQueryDto): Promise<QueueEntry[]>;
    findOne(id: string): Promise<QueueEntry>;
    create(createQueueEntryDto: CreateQueueEntryDto): Promise<QueueEntry>;
    updateStatus(id: string, updateStatusDto: UpdateQueueStatusDto): Promise<QueueEntry>;
    assignDoctor(id: string, assignDoctorDto: AssignDoctorDto): Promise<QueueEntry>;
    private generateQueueNumber;
}
//# sourceMappingURL=queue.service.d.ts.map