import { Controller, Get, Post, Body, Put, Delete, Param } from '@nestjs/common';
import { EspecialistasService } from './especialistas.service';
import { Especialista } from './especialista.entity';

@Controller('especialistas')
export class EspecialistasController {
  constructor(private readonly especialistasService: EspecialistasService) {}

  // Obtener todos los especialistas
  @Get()
  findAll() {
    return this.especialistasService.findAll();
  }

  // Guardar un nuevo especialista
  @Post()
  create(@Body() especialista: Partial<Especialista>) {
    return this.especialistasService.create(especialista);
  }

  // Actualizar un especialista existente
  @Put(':id')
  update(@Param('id') id: string, @Body() especialista: Partial<Especialista>) {
    return this.especialistasService.update(id, especialista);
  }

  // Eliminar un especialista
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.especialistasService.remove(id);
  }
}