import { IsString, IsEnum, IsObject, IsOptional } from 'class-validator';
import { Gender } from '../entities/doctor.entity';

export class CreateDoctorDto {
  @IsString()
  name: string;

  @IsString()
  specialization: string;

  @IsEnum(Gender)
  gender: Gender;

  @IsString()
  location: string;

  @IsObject()
  availability: Record<string, string[][]>;
}

export class UpdateDoctorDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  specialization?: string;

  @IsOptional()
  @IsEnum(Gender)
  gender?: Gender;

  @IsOptional()
  @IsString()
  location?: string;

  @IsOptional()
  @IsObject()
  availability?: Record<string, string[][]>;
}

export class DoctorQueryDto {
  @IsOptional()
  @IsString()
  specialization?: string;

  @IsOptional()
  @IsString()
  location?: string;

  @IsOptional()
  @IsString()
  availableAt?: string;
}
