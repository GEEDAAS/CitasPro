import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Servicio } from './servicio.entity';

@Injectable()
export class ServiciosService {
  constructor(
    @InjectRepository(Servicio)
    private serviciosRepository: Repository<Servicio>,
  ) {}

  // Función para obtener todos los servicios
  findAll(): Promise<Servicio[]> {
    return this.serviciosRepository.find();
  }

  // Función para guardar un nuevo servicio
  create(servicio: Partial<Servicio>): Promise<Servicio> {
    const nuevoServicio = this.serviciosRepository.create(servicio);
    return this.serviciosRepository.save(nuevoServicio);
  }

  // Función para eliminar un servicio
  async remove(id: string): Promise<void> {
    await this.serviciosRepository.delete(id);
  }

  // Función para actualizar un servicio
  async update(id: string, servicio: Partial<Servicio>): Promise<Servicio> {
    // 1. Buscamos el servicio original primero
    const servicioExistente = await this.serviciosRepository.findOneBy({ id_servicio: id });
    
    if (!servicioExistente) {
      throw new Error(`Servicio con id ${id} no encontrado`);
    }

    // 2. Mezclamos los datos nuevos con los viejos y guardamos
    const servicioActualizado = Object.assign(servicioExistente, servicio);
    return this.serviciosRepository.save(servicioActualizado);
  }
}