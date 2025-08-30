import { Controller, Get, Post, Body, Patch, Param, Query, UseGuards } from '@nestjs/common';
import { QueueService } from './queue.service';
import { CreateQueueEntryDto, UpdateQueueStatusDto, AssignDoctorDto, QueueQueryDto } from '../dto/queue.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { QueueEntry } from '../entities/queue-entry.entity';

@Controller('queue')
// @UseGuards(JwtAuthGuard)
export class QueueController {
  constructor(private readonly queueService: QueueService) {}

  @Get()
  async findAll(@Query() query: QueueQueryDto): Promise<QueueEntry[]> {
    return this.queueService.findAll(query);
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<QueueEntry> {
    return this.queueService.findOne(id);
  }

  @Post()
  async create(@Body() createQueueEntryDto: CreateQueueEntryDto): Promise<QueueEntry> {
    return this.queueService.create(createQueueEntryDto);
  }

  @Patch(':id/status')
  async updateStatus(@Param('id') id: string, @Body() updateStatusDto: UpdateQueueStatusDto): Promise<QueueEntry> {
    return this.queueService.updateStatus(id, updateStatusDto);
  }

  @Patch(':id/assign')
  async assignDoctor(@Param('id') id: string, @Body() assignDoctorDto: AssignDoctorDto): Promise<QueueEntry> {
    return this.queueService.assignDoctor(id, assignDoctorDto);
  }
}
