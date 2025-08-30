import { IsString, IsDateString, IsOptional } from 'class-validator';

export class CreatePatientDto {
  @IsString()
  fullName: string;

  @IsString()
  phone: string;

  @IsDateString()
  dob: string;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class UpdatePatientDto {
  @IsOptional()
  @IsString()
  fullName?: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsDateString()
  dob?: string;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class PatientQueryDto {
  @IsOptional()
  @IsString()
  q?: string;
}
