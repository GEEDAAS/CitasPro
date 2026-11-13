import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EspecialistasService } from './especialistas.service';
import { EspecialistasController } from './especialistas.controller';
import { Especialista } from './entities/especialista.entity'; // Importamos tu entidad

@Module({
  // ¡ESTA ES LA LÍNEA MÁGICA! Le da permiso al servicio para usar la tabla en la base de datos
  imports: [TypeOrmModule.forFeature([Especialista])],
  controllers: [EspecialistasController],
  providers: [EspecialistasService],
})
export class EspecialistasModule {}