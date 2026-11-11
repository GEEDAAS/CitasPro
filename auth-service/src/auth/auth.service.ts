import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../user.entity';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  // 1. Guardar un nuevo usuario con contraseña encriptada
  async registrar(correo: string, passwordPlana: string, rol: string = 'ADMIN') {
    // Verificamos que el correo no exista ya
    const existeUsuario = await this.userRepository.findOne({ where: { correo } });
    if (existeUsuario) {
      throw new BadRequestException('Este correo ya está registrado en el sistema.');
    }

    // Encriptamos la contraseña
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(passwordPlana, salt);

    // Guardamos en PostgreSQL
    const nuevoUsuario = this.userRepository.create({
      correo,
      password_hash,
      rol,
    });

    const usuarioGuardado = await this.userRepository.save(nuevoUsuario);
    return { 
      exito: true,
      mensaje: 'Usuario registrado exitosamente', 
      id_usuario: usuarioGuardado.id_usuario 
    };
  }

  // 2. Validar credenciales para iniciar sesión
  async login(correo: string, passwordPlana: string) {
    const usuario = await this.userRepository.findOne({ where: { correo } });
    
    if (!usuario) {
      throw new UnauthorizedException('Credenciales incorrectas');
    }

    // Comparamos la contraseña enviada con la encriptada en la BD
    const passwordValida = await bcrypt.compare(passwordPlana, usuario.password_hash);
    if (!passwordValida) {
      throw new UnauthorizedException('Credenciales incorrectas');
    }

    return { 
      exito: true, 
      id_usuario: usuario.id_usuario, 
      rol: usuario.rol 
    };
  }
}