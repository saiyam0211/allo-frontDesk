import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { Doctor } from '../entities/doctor.entity';
import { Patient } from '../entities/patient.entity';
import * as bcrypt from 'bcrypt';

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule);

  try {
    const userRepository = app.get(getRepositoryToken(User));
    const doctorRepository = app.get(getRepositoryToken(Doctor));
    const patientRepository = app.get(getRepositoryToken(Patient));

    // Seed users
    const existingUser = await userRepository.findOne({ where: { email: 'desk@clinic.test' } });
    if (!existingUser) {
      const passwordHash = await bcrypt.hash('desk123', 10);
      await userRepository.save({
        email: 'desk@clinic.test',
        passwordHash,
        role: 'FRONT_DESK',
      });
      console.log('✅ User seeded');
    }

    // Seed doctors
    const existingDoctors = await doctorRepository.find();
    if (existingDoctors.length === 0) {
      await doctorRepository.save([
        {
          name: 'Dr. A. Mehta',
          specialization: 'Cardiology',
          gender: 'FEMALE',
          location: 'Main Wing',
          availability: {
            Mon: [['09:00', '12:00'], ['14:00', '17:00']],
            Wed: [['10:00', '13:00']],
          },
        },
        {
          name: 'Dr. R. Iyer',
          specialization: 'Dermatology',
          gender: 'MALE',
          location: 'Annexe',
          availability: {
            Tue: [['11:00', '15:00']],
            Thu: [['09:00', '12:00']],
          },
        },
      ]);
      console.log('✅ Doctors seeded');
    }

    // Seed patients
    const existingPatients = await patientRepository.find();
    if (existingPatients.length === 0) {
      await patientRepository.save([
        {
          fullName: 'Priya Sharma',
          phone: '9000000001',
          dob: new Date('1990-05-15'),
        },
        {
          fullName: 'Aman Gupta',
          phone: '9000000002',
          dob: new Date('1985-08-22'),
        },
      ]);
      console.log('✅ Patients seeded');
    }

    console.log('🎉 Database seeding completed successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await app.close();
  }
}

seed();
