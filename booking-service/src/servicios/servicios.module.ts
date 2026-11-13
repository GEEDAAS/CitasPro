import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ServiciosService } from './servicios.service';
import { ServiciosController } from './servicios.controller';
import { Servicio } from './entities/servicio.entity';

@Module({
  // Importamos la entidad para poder manipularla en el Service
  imports: [TypeOrmModule.forFeature([Servicio])], 
  controllers: [ServiciosController],
  providers: [ServiciosService],
})
export class ServiciosModule {}