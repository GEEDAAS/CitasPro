import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ServiciosModule } from './servicios/servicios.module';
import { Servicio } from './servicios/entities/servicio.entity';
import { EspecialistasModule } from './especialistas/especialistas.module';
import { Especialista } from './especialistas/entities/especialista.entity';
import { CitasModule } from './citas/citas.module';
import { Cita } from './citas/entities/cita.entity';

@Module({
  imports: [
    // Lector de variables de entorno
    ConfigModule.forRoot({ 
      isGlobal: true,
      envFilePath: '../.env', // Asegúrate de que el archivo .env esté en la raíz del proyecto
     }),
    
    // Conexión a PostgreSQL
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
        entities: [Servicio, Especialista, Cita],
        synchronize: true, // Crea las tablas automáticamente en desarrollo
      }),
    }),
    ServiciosModule,
    EspecialistasModule,
    CitasModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}