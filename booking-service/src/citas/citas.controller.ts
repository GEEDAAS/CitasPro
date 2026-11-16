import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { CitasService } from './citas.service';

@Controller('citas') // Ruta principal: http://localhost:3001/citas
export class CitasController {
  constructor(private readonly citasService: CitasService) {}

  @Post()
  crear(@Body() body: any) {
    return this.citasService.crear(body);
  }

  @Get()
  obtenerTodas() {
    return this.citasService.obtenerTodas();
  }

  @Put(':id/estado')
  actualizarEstado(@Param('id') id: string, @Body('estado') estado: string) {
    return this.citasService.actualizarEstado(id, estado);
  }

  @Delete(':id')
  eliminar(@Param('id') id: string) {
    return this.citasService.eliminar(id);
  }
}