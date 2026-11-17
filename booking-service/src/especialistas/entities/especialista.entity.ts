import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('especialistas')
export class Especialista {
  @PrimaryGeneratedColumn('uuid')
  id_especialista: string;

  @Column({ length: 255 })
  nombre: string;

  @Column({ length: 255, nullable: true })
  correo: string;

  @Column({ type: 'jsonb' })
  horario_laboral: any;
}