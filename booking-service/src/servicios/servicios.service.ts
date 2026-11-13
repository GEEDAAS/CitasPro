import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Servicio } from './entities/servicio.entity';

@Injectable()
export class ServiciosService {
  constructor(
    @InjectRepository(Servicio)
    private servicioRepository: Repository<Servicio>,
  ) {}

  async crear(datos: Partial<Servicio>) {
    const nuevoServicio = this.servicioRepository.create(datos);
    return await this.servicioRepository.save(nuevoServicio);
  }

  async obtenerTodos() {
    return await this.servicioRepository.find();
  }

  // Función para actualizar un servicio existente
  async update(id: string, datos: Partial<Servicio>) {
    // Buscamos el servicio original primero para evitar errores de Typescript
    const servicioExistente = await this.servicioRepository.findOneBy({ id_servicio: id });
    
    if (!servicioExistente) {
      throw new Error(`Servicio no encontrado`);
    }

    // Mezclamos los datos nuevos con los viejos y guardamos
    const servicioActualizado = Object.assign(servicioExistente, datos);
    return await this.servicioRepository.save(servicioActualizado);
  }

  // Función para eliminar un servicio
  async remove(id: string) {
    return await this.servicioRepository.delete(id);
  }
}