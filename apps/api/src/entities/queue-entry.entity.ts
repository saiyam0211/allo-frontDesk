import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, Index, Unique } from 'typeorm';
import { Patient } from './patient.entity';
import { Doctor } from './doctor.entity';

export enum QueueStatus {
  WAITING = 'WAITING',
  WITH_DOCTOR = 'WITH_DOCTOR',
  COMPLETED = 'COMPLETED',
}

@Entity('queue_entries')
@Index(['queueNumber'])
@Unique(['queueNumber', 'createdAt'])
export class QueueEntry {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  queueNumber: number;

  @Column()
  patientId: string;

  @Column({ nullable: true })
  doctorId: string | null;

  @Column({
    type: 'enum',
    enum: QueueStatus,
    default: QueueStatus.WAITING,
  })
  status: QueueStatus;

  @Column({ type: 'int', default: 0 })
  priority: number;

  @CreateDateColumn()
  createdAt: Date;

  @Column({ type: 'datetime', nullable: true })
  completedAt: Date | null;

  @ManyToOne(() => Patient, (patient) => patient.queueEntries)
  @JoinColumn({ name: 'patientId' })
  patient: Patient;

  @ManyToOne(() => Doctor, (doctor) => doctor.queueEntries)
  @JoinColumn({ name: 'doctorId' })
  doctor: Doctor | null;
}
