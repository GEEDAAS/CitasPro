import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { User } from '../user.entity'; // Importamos tu entidad (tabla) de usuarios

@Module({
  // Le damos permiso a este módulo para manipular la tabla de Usuarios
  imports: [TypeOrmModule.forFeature([User])], 
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}