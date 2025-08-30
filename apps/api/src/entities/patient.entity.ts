import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { QueueEntry } from './queue-entry.entity';
import { Appointment } from './appointment.entity';

@Entity('patients')
export class Patient {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  fullName: string;

  @Column()
  phone: string;

  @Column({ type: 'date' })
  dob: Date;

  @Column({ type: 'text', nullable: true })
  notes: string | null;

  @OneToMany(() => QueueEntry, (queueEntry) => queueEntry.patient)
  queueEntries: QueueEntry[];

  @OneToMany(() => Appointment, (appointment) => appointment.patient)
  appointments: Appointment[];
}
