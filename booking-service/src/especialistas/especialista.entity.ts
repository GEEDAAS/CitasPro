import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('especialistas') // Nombre de la tabla en PostgreSQL
export class Especialista {
  @PrimaryGeneratedColumn('uuid')
  id_especialista: string;

  @Column({ length: 255 })
  nombre: string;

  // JSONB es perfecto en PostgreSQL para guardar horarios dinámicos
  @Column({ type: 'jsonb' })
  horario_laboral: any; 
}