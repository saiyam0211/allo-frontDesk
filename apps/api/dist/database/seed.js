"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("../app.module");
const typeorm_1 = require("@nestjs/typeorm");
const user_entity_1 = require("../entities/user.entity");
const doctor_entity_1 = require("../entities/doctor.entity");
const patient_entity_1 = require("../entities/patient.entity");
const bcrypt = __importStar(require("bcrypt"));
async function seed() {
    const app = await core_1.NestFactory.createApplicationContext(app_module_1.AppModule);
    try {
        const userRepository = app.get((0, typeorm_1.getRepositoryToken)(user_entity_1.User));
        const doctorRepository = app.get((0, typeorm_1.getRepositoryToken)(doctor_entity_1.Doctor));
        const patientRepository = app.get((0, typeorm_1.getRepositoryToken)(patient_entity_1.Patient));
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
    }
    catch (error) {
        console.error('❌ Error seeding database:', error);
    }
    finally {
        await app.close();
    }
}
seed();
//# sourceMappingURL=seed.js.map