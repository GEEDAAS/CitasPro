import { Controller, Post, Body } from '@nestjs/common';
import { AppService } from './app.service';

@Controller('auth') // Ruta principal de este microservicio
export class AppController {
  constructor(private readonly appService: AppService) {}

  // Esta será nuestra puerta de entrada: POST /auth/register
  @Post('register')
  async registrar(@Body() body: any) {
    // Tomamos los datos que nos envíen por la web y los pasamos a la base de datos
    return this.appService.registrarUsuario(
      body.correo,
      body.password_hash,
      body.rol,
    );
  }

  // Esta será nuestra puerta para iniciar sesión: POST /auth/login
  @Post('login')
  async login(@Body() body: any) {
    return this.appService.validarUsuario(body.correo, body.password_hash);
  }
}