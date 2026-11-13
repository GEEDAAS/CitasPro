import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Especialista } from './entities/especialista.entity';

@Injectable()
export class EspecialistasService {
  constructor(
    @InjectRepository(Especialista)
    private especialistaRepository: Repository<Especialista>,
  ) {}

  async crear(datos: Partial<Especialista>) {
    const nuevo = this.especialistaRepository.create(datos);
    return await this.especialistaRepository.save(nuevo);
  }

  async obtenerTodos() {
    return await this.especialistaRepository.find();
  }

  async update(id: string, datos: Partial<Especialista>) {
    const especialistaExistente = await this.especialistaRepository.findOneBy({ id_especialista: id });
    if (!especialistaExistente) throw new Error(`Especialista no encontrado`);
    
    const actualizado = Object.assign(especialistaExistente, datos);
    return await this.especialistaRepository.save(actualizado);
  }

  async remove(id: string) {
    return await this.especialistaRepository.delete(id);
  }
}