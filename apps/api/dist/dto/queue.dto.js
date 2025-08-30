"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QueueQueryDto = exports.AssignDoctorDto = exports.UpdateQueueStatusDto = exports.CreateQueueEntryDto = void 0;
const class_validator_1 = require("class-validator");
const queue_entry_entity_1 = require("../entities/queue-entry.entity");
class CreateQueueEntryDto {
    patientId;
    doctorId;
    priority;
}
exports.CreateQueueEntryDto = CreateQueueEntryDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateQueueEntryDto.prototype, "patientId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateQueueEntryDto.prototype, "doctorId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(10),
    __metadata("design:type", Number)
], CreateQueueEntryDto.prototype, "priority", void 0);
class UpdateQueueStatusDto {
    status;
}
exports.UpdateQueueStatusDto = UpdateQueueStatusDto;
__decorate([
    (0, class_validator_1.IsEnum)(queue_entry_entity_1.QueueStatus),
    __metadata("design:type", String)
], UpdateQueueStatusDto.prototype, "status", void 0);
class AssignDoctorDto {
    doctorId;
}
exports.AssignDoctorDto = AssignDoctorDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AssignDoctorDto.prototype, "doctorId", void 0);
class QueueQueryDto {
    status;
    doctorId;
}
exports.QueueQueryDto = QueueQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(queue_entry_entity_1.QueueStatus),
    __metadata("design:type", String)
], QueueQueryDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], QueueQueryDto.prototype, "doctorId", void 0);
//# sourceMappingURL=queue.dto.js.map