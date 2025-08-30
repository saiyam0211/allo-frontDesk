import { QueueService } from './queue.service';
import { CreateQueueEntryDto, UpdateQueueStatusDto, AssignDoctorDto, QueueQueryDto } from '../dto/queue.dto';
import { QueueEntry } from '../entities/queue-entry.entity';
export declare class QueueController {
    private readonly queueService;
    constructor(queueService: QueueService);
    findAll(query: QueueQueryDto): Promise<QueueEntry[]>;
    findOne(id: string): Promise<QueueEntry>;
    create(createQueueEntryDto: CreateQueueEntryDto): Promise<QueueEntry>;
    updateStatus(id: string, updateStatusDto: UpdateQueueStatusDto): Promise<QueueEntry>;
    assignDoctor(id: string, assignDoctorDto: AssignDoctorDto): Promise<QueueEntry>;
}
//# sourceMappingURL=queue.controller.d.ts.map