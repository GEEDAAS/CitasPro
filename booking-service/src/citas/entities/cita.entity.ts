import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Especialista } from '../../especialistas/entities/especialista.entity';
import { Servicio } from '../../servicios/entities/servicio.entity';

@Entity('citas')
export class Cita {
  @PrimaryGeneratedColumn('uuid')
  id_cita: string;

  // ID del usuario que viene de tu auth-service
  @Column({ type: 'uuid' })
  id_cliente: string; 

  // Relación con la tabla Especialistas
  @ManyToOne(() => Especialista)
  @JoinColumn({ name: 'id_especialista' })
  especialista: Especialista;

  // Relación con la tabla Servicios
  @ManyToOne(() => Servicio)
  @JoinColumn({ name: 'id_servicio' })
  servicio: Servicio;

  @Column({ type: 'date' })
  fecha_cita: string;

  @Column({ type: 'time' })
  hora_inicio: string;

  @Column({ type: 'time' })
  hora_fin: string;

  @Column({ type: 'varchar', length: 50, default: 'Confirmada' })
  estado: string;
}