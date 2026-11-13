import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('servicios') // Nombre de la tabla en PostgreSQL
export class Servicio {
  @PrimaryGeneratedColumn('uuid')
  id_servicio: string;

  @Column({ length: 255 })
  nombre: string;

  @Column('int')
  duracion_minutos: number;

  @Column('decimal', { precision: 10, scale: 2 })
  precio: number;
}