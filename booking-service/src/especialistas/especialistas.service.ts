import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Especialista } from './especialista.entity';

@Injectable()
export class EspecialistasService {
  constructor(
    @InjectRepository(Especialista)
    private especialistasRepository: Repository<Especialista>,
  ) {}

  // Obtener todos los especialistas
  findAll(): Promise<Especialista[]> {
    return this.especialistasRepository.find();
  }

  // Guardar un nuevo especialista
  create(especialista: Partial<Especialista>): Promise<Especialista> {
    const nuevoEspecialista = this.especialistasRepository.create(especialista);
    return this.especialistasRepository.save(nuevoEspecialista);
  }

  // Actualizar un especialista existente
  async update(id: string, especialista: Partial<Especialista>): Promise<Especialista> {
    const especialistaExistente = await this.especialistasRepository.findOneBy({ id_especialista: id });
    if (!especialistaExistente) throw new Error(`Especialista no encontrado`);
    const especialistaActualizado = Object.assign(especialistaExistente, especialista);
    return this.especialistasRepository.save(especialistaActualizado);
  }

  // Eliminar un especialista
  async remove(id: string): Promise<void> {
    await this.especialistasRepository.delete(id);
  }
}