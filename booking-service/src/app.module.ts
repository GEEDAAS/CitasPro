import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { Servicio } from './servicios/servicio.entity';
import { Especialista } from './especialistas/especialista.entity';
import { ServiciosController } from './servicios/servicios.controller';
import { ServiciosService } from './servicios/servicios.service';
import { EspecialistasController } from './especialistas/especialistas.controller';
import { EspecialistasService } from './especialistas/especialistas.service';

@Module({
  imports: [
    // 1. Inicializamos ConfigModule para leer el archivo .env de forma global
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '../.env',
    }),
    
    // 2. Usamos forRootAsync para inyectar de manera segura las credenciales desde el .env
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('POSTGRES_HOST') || 'localhost',
        port: parseInt(configService.get<string>('POSTGRES_PORT') || '5432', 10),
        username: configService.get<string>('POSTGRES_USER'),
        password: configService.get<string>('POSTGRES_PASSWORD'),
        database: configService.get<string>('POSTGRES_DB'),
        entities: [Servicio, Especialista],
        synchronize: true, // Nota: Cambiar a false en producción final
      }),
    }),
    
    TypeOrmModule.forFeature([Servicio, Especialista]),
  ],
  controllers: [AppController, ServiciosController, EspecialistasController],
  providers: [AppService, ServiciosService, EspecialistasService],
})
export class AppModule {}