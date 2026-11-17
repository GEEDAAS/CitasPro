import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import * as nodemailer from 'nodemailer';

@Controller()
export class AppController {
  @EventPattern('cita_creada')
  async manejarCitaCreada(@Payload() data: any) {
    console.log('\n=========================================');
    console.log('📩 ENVIANDO CORREOS REALES VÍA GMAIL');
    console.log(`Cliente: ${data.correo_cliente}`);
    if (data.correo_especialista) {
      console.log(`Especialista: ${data.correo_especialista}`);
    }

    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.MAIL_USER,
          pass: process.env.MAIL_PASS,
        },
      });

      // 1. Correo de confirmación al CLIENTE
      if (data.correo_cliente) {
        await transporter.sendMail({
          from: `"CitaPro Notificaciones" <${process.env.MAIL_USER}>`,
          to: data.correo_cliente,
          subject: `✅ Cita Confirmada: ${data.servicio}`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto; border: 1px solid #e5e7eb; border-radius: 12px; padding: 24px;">
              <h2 style="color: #0056D2; text-align: center;">¡Tu cita en CitaPro está confirmada!</h2>
              <p style="color: #374151;">Hola, hemos registrado tu reservación con los siguientes detalles:</p>
              <div style="background-color: #F3F4F6; padding: 16px; border-radius: 8px; margin: 16px 0;">
                <p style="margin: 6px 0;"><strong>Servicio:</strong> ${data.servicio}</p>
                <p style="margin: 6px 0;"><strong>Especialista:</strong> ${data.especialista}</p>
                <p style="margin: 6px 0;"><strong>Fecha:</strong> ${data.fecha}</p>
                <p style="margin: 6px 0;"><strong>Hora:</strong> ${data.hora}</p>
              </div>
              <p style="color: #6B7280; font-size: 13px; text-align: center;">Gracias por confiar en CitaPro.</p>
            </div>
          `,
        });
        console.log('✅ Correo real enviado al CLIENTE.');
      }

      // 2. Correo de notificación al ESPECIALISTA
      if (data.correo_especialista) {
        await transporter.sendMail({
          from: `"CitaPro Agenda" <${process.env.MAIL_USER}>`,
          to: data.correo_especialista,
          subject: `📅 Nueva Cita Asignada: ${data.servicio}`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto; border: 1px solid #e5e7eb; border-radius: 12px; padding: 24px;">
              <h2 style="color: #0056D2; text-align: center;">Nueva Cita en tu Agenda</h2>
              <p style="color: #374151;">Hola <strong>${data.especialista}</strong>, se ha agendado una nueva cita contigo:</p>
              <div style="background-color: #F3F4F6; padding: 16px; border-radius: 8px; margin: 16px 0;">
                <p style="margin: 6px 0;"><strong>Servicio:</strong> ${data.servicio}</p>
                <p style="margin: 6px 0;"><strong>Paciente (Correo):</strong> ${data.correo_cliente || 'No especificado'}</p>
                <p style="margin: 6px 0;"><strong>Fecha:</strong> ${data.fecha}</p>
                <p style="margin: 6px 0;"><strong>Hora:</strong> ${data.hora}</p>
              </div>
              <p style="color: #6B7280; font-size: 13px; text-align: center;">Puedes consultar el detalle completo en tu panel web de CitaPro.</p>
            </div>
          `,
        });
        console.log('✅ Correo real enviado al ESPECIALISTA.');
      }

      console.log('=========================================\n');
    } catch (error) {
      console.error('❌ Error al enviar los correos por Gmail:', error);
    }
  }

  @EventPattern('cita_estado_actualizado')
  manejarCambioEstado(@Payload() data: any) {
    console.log(`\n🔔 ALERTA: La cita ${data.id_cita} cambió su estado a: ${data.estado}\n`);
  }
}