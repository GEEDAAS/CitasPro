import { Injectable, BadRequestException, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClientProxy } from '@nestjs/microservices';
import { Cita } from './entities/cita.entity';

@Injectable()
export class CitasService {
  constructor(
    @InjectRepository(Cita)
    private citaRepository: Repository<Cita>,
    @Inject('NOTIFICATIONS_SERVICE')
    private notificationsClient: ClientProxy,
  ) {}

  async crear(datos: any) {
    // 1. Extraemos también correo_cliente desde los datos que envía la app móvil
    const {
      id_cliente,
      correo_cliente,
      id_especialista,
      id_servicio,
      fecha_cita,
      hora_inicio,
      hora_fin,
    } = datos;

    const citaOcupada = await this.citaRepository.findOne({
      where: {
        especialista: { id_especialista },
        fecha_cita,
        hora_inicio,
        estado: 'Confirmada',
      },
    });

    if (citaOcupada) {
      throw new BadRequestException('El especialista ya tiene una cita agendada en este horario.');
    }

    const nuevaCita = this.citaRepository.create({
      id_cliente,
      especialista: { id_especialista },
      servicio: { id_servicio },
      fecha_cita,
      hora_inicio,
      hora_fin,
      estado: 'Confirmada',
    });

    const citaGuardada = await this.citaRepository.save(nuevaCita);

    const citaCompleta = await this.citaRepository.findOne({
      where: { id_cita: citaGuardada.id_cita },
      relations: { especialista: true, servicio: true },
    });

    // 2. Enviamos correo_cliente hacia el notification-service por Redis
    this.notificationsClient.emit('cita_creada', {
      id_cita: citaGuardada.id_cita,
      id_cliente,
      correo_cliente: correo_cliente || 'cliente@citapro.com',
      correo_especialista: citaCompleta?.especialista?.correo || null,
      servicio: citaCompleta?.servicio?.nombre || id_servicio,
      especialista: citaCompleta?.especialista?.nombre || id_especialista,
      fecha: fecha_cita,
      hora: hora_inicio,
    });

    return citaGuardada;
  }

  async obtenerTodas() {
    return await this.citaRepository.find({
      relations: {
        especialista: true,
        servicio: true,
      },
    });
  }

  async actualizarEstado(id: string, estado: string) {
    const cita = await this.citaRepository.findOneBy({ id_cita: id });
    if (!cita) {
      throw new BadRequestException('Cita no encontrada');
    }
    cita.estado = estado;
    const actualizada = await this.citaRepository.save(cita);

    this.notificationsClient.emit('cita_estado_actualizado', {
      id_cita: id,
      estado,
    });

    return actualizada;
  }

  async eliminar(id: string) {
    return await this.citaRepository.delete(id);
  }
}