import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth') // Ruta principal: localhost:3000/auth
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  registrar(@Body() body: any) {
    // Captura el JSON que enviará tu aplicación web/móvil
    return this.authService.registrar(body.correo, body.password, body.rol);
  }

  @Post('login')
  login(@Body() body: any) {
    return this.authService.login(body.correo, body.password);
  }
}