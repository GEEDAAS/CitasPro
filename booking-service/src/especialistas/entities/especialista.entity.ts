import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('especialistas')
export class Especialista {
  @PrimaryGeneratedColumn('uuid')
  id_especialista: string;

  @Column({ length: 255 })
  nombre: string;

  // Usamos JSONB para guardar horarios dinámicos (ej. turnos, días)
  @Column({ type: 'jsonb' })
  horario_laboral: any; 
}