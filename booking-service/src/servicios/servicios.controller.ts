import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { ServiciosService } from './servicios.service';

@Controller('servicios')
export class ServiciosController {
  constructor(private readonly serviciosService: ServiciosService) {}

  @Post()
  crear(@Body() body: any) {
    return this.serviciosService.crear(body);
  }

  @Get()
  obtenerTodos() {
    return this.serviciosService.obtenerTodos();
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.serviciosService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.serviciosService.remove(id);
  }
}