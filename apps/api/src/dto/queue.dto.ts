import { IsString, IsEnum, IsOptional, IsInt, Min, Max } from 'class-validator';
import { QueueStatus } from '../entities/queue-entry.entity';

export class CreateQueueEntryDto {
  @IsString()
  patientId: string;

  @IsOptional()
  @IsString()
  doctorId?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(10)
  priority?: number;
}

export class UpdateQueueStatusDto {
  @IsEnum(QueueStatus)
  status: QueueStatus;
}

export class AssignDoctorDto {
  @IsString()
  doctorId: string;
}

export class QueueQueryDto {
  @IsOptional()
  @IsEnum(QueueStatus)
  status?: QueueStatus;

  @IsOptional()
  @IsString()
  doctorId?: string;
}
