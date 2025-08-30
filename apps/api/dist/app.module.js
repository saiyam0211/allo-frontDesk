"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const auth_module_1 = require("./auth/auth.module");
const auth_controller_1 = require("./auth/auth.controller");
const doctors_module_1 = require("./doctors/doctors.module");
const patients_module_1 = require("./patients/patients.module");
const queue_module_1 = require("./queue/queue.module");
const appointments_module_1 = require("./appointments/appointments.module");
const health_module_1 = require("./health/health.module");
const user_entity_1 = require("./entities/user.entity");
const doctor_entity_1 = require("./entities/doctor.entity");
const patient_entity_1 = require("./entities/patient.entity");
const queue_entry_entity_1 = require("./entities/queue-entry.entity");
const appointment_entity_1 = require("./entities/appointment.entity");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            typeorm_1.TypeOrmModule.forRoot({
                type: 'mysql',
                host: process.env.DB_HOST || '127.0.0.1',
                port: parseInt(process.env.DB_PORT || '3306'),
                username: process.env.DB_USERNAME || 'root',
                password: process.env.DB_PASSWORD || 'password',
                database: process.env.DB_DATABASE || 'clinic',
                entities: [user_entity_1.User, doctor_entity_1.Doctor, patient_entity_1.Patient, queue_entry_entity_1.QueueEntry, appointment_entity_1.Appointment],
                synchronize: process.env.NODE_ENV === 'development',
                logging: process.env.NODE_ENV === 'development',
                extra: {
                    connectionLimit: 10,
                },
                connectTimeout: 60000,
                acquireTimeout: 60000,
            }),
            auth_module_1.AuthModule,
            doctors_module_1.DoctorsModule,
            patients_module_1.PatientsModule,
            queue_module_1.QueueModule,
            appointments_module_1.AppointmentsModule,
            health_module_1.HealthModule,
        ],
        controllers: [auth_controller_1.AuthController],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map