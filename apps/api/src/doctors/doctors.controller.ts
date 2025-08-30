import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { DoctorsService } from './doctors.service';
import { CreateDoctorDto, UpdateDoctorDto, DoctorQueryDto } from '../dto/doctor.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Doctor } from '../entities/doctor.entity';

@Controller('doctors')
// @UseGuards(JwtAuthGuard)
export class DoctorsController {
  constructor(private readonly doctorsService: DoctorsService) {}

  @Get()
  async findAll(@Query() query: DoctorQueryDto): Promise<Doctor[]> {
    return this.doctorsService.findAll(query);
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Doctor> {
    return this.doctorsService.findOne(id);
  }

  @Post()
  async create(@Body() createDoctorDto: CreateDoctorDto): Promise<Doctor> {
    return this.doctorsService.create(createDoctorDto);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateDoctorDto: UpdateDoctorDto): Promise<Doctor> {
    return this.doctorsService.update(id, updateDoctorDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string): Promise<void> {
    return this.doctorsService.remove(id);
  }

  @Get(':id/slots')
  async getAvailableSlots(@Param('id') id: string, @Query('date') date: string): Promise<string[]> {
    return this.doctorsService.getAvailableSlots(id, date);
  }
}
