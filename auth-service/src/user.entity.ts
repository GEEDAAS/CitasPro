import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('usuarios') // Así se llamará la tabla en PostgreSQL
export class User {
  @PrimaryGeneratedColumn('uuid')
  id_usuario: string;

  @Column({ unique: true, length: 255 })
  correo: string;

  @Column({ length: 255 })
  password_hash: string;

  @Column({ length: 50 })
  rol: string; // Ej: 'ADMIN', 'CLIENTE'

  @CreateDateColumn()
  fecha_creacion: Date;
}