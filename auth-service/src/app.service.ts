import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class AppService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  // Esta función guarda un nuevo usuario en la base de datos PostgreSQL
  async registrarUsuario(correo: string, password_hash: string, rol: string) {
    const nuevoUsuario = this.userRepository.create({
      correo,
      password_hash,
      rol,
    });
    
    return await this.userRepository.save(nuevoUsuario);
  }

  // Esta función valida si el usuario existe y si su contraseña es correcta
  async validarUsuario(correo: string, password_hash: string) {
    const usuario = await this.userRepository.findOne({ where: { correo } });
    
    if (usuario && usuario.password_hash === password_hash) {
      return { exito: true, id_usuario: usuario.id_usuario, rol: usuario.rol };
    }
    return { exito: false, mensaje: 'Credenciales incorrectas' };
  }
}