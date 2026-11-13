import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { EspecialistasService } from './especialistas.service';

@Controller('especialistas') // Ruta principal: localhost:3001/especialistas
export class EspecialistasController {
  constructor(private readonly especialistasService: EspecialistasService) {}

  @Post()
  crear(@Body() body: any) {
    return this.especialistasService.crear(body);
  }

  @Get()
  obtenerTodos() {
    return this.especialistasService.obtenerTodos();
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.especialistasService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.especialistasService.remove(id);
  }
}