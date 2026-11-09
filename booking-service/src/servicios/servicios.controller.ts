import { Controller, Get, Post, Body, Delete, Param, Put } from '@nestjs/common';
import { ServiciosService } from './servicios.service';
import { Servicio } from './servicio.entity';

@Controller('servicios')
export class ServiciosController {
  constructor(private readonly serviciosService: ServiciosService) {}

  @Get()
  findAll() {
    return this.serviciosService.findAll();
  }

  @Post()
  create(@Body() servicio: Partial<Servicio>) {
    return this.serviciosService.create(servicio);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.serviciosService.remove(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() servicio: Partial<Servicio>) {
    return this.serviciosService.update(id, servicio);
  }
}