import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import * as nodemailer from 'nodemailer';

@Controller()
export class AppController {
  @EventPattern('cita_creada')
  async manejarCitaCreada(@Payload() data: any) {
    console.log('\n=========================================');
    console.log('📩 PROCESANDO NOTIFICACIÓN POR CORREO');
    console.log(`Destinatario: ${data.correo_cliente || 'cliente@citapro.com'}`);

    try {
      // 1. Creamos cuenta de prueba automática en Ethereal (no requiere configuración)
      const cuentaPrueba = await nodemailer.createTestAccount();

      const transporter = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: {
          user: cuentaPrueba.user,
          pass: cuentaPrueba.pass,
        },
        /* --- SI QUIERES USAR GMAIL REAL, COMENTA LO DE ARRIBA Y USA ESTO: ---
        service: 'gmail',
        auth: {
          user: 'tu_correo@gmail.com',
          pass: 'tu_contraseña_de_aplicacion_16_letras',
        },
        */
      });

      // 2. Enviamos el correo con diseño HTML
      const info = await transporter.sendMail({
        from: '"CitaPro Notificaciones" <no-reply@citapro.com>',
        to: data.correo_cliente || 'cliente@citapro.com',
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

      console.log('✅ Correo enviado exitosamente.');
      console.log('🔗 Ver correo en navegador:', nodemailer.getTestMessageUrl(info));
      console.log('=========================================\n');
    } catch (error) {
      console.error('❌ Error al enviar el correo:', error);
    }
  }

  @EventPattern('cita_estado_actualizado')
  manejarCambioEstado(@Payload() data: any) {
    console.log(`\n🔔 ALERTA: La cita ${data.id_cita} cambió su estado a: ${data.estado}\n`);
  }
}