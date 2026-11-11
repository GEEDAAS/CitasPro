import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { User } from './user.entity';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    // 1. Inicializamos ConfigModule para que lea el archivo .env
    ConfigModule.forRoot({
      isGlobal: true, 
      envFilePath: '../.env'
    }),
    
    // 2. Usamos forRootAsync y ConfigService para inyectar las credenciales seguras
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        // Cambia 'localhost' por el nombre del contenedor si corres NestJS en Docker, 
        // o déjalo en localhost si lo corres en tu PC
        host: configService.get<string>('POSTGRES_HOST') || 'localhost',
        port: configService.get<number>('POSTGRES_PORT') || 5432,
        username: configService.get<string>('POSTGRES_USER'),
        password: configService.get<string>('POSTGRES_PASSWORD'),
        database: configService.get<string>('POSTGRES_DB'),
        entities: [User],
        synchronize: true, // NOTA: Cambiar a false en producción final
      }),
    }),
    
    // Tu línea mágica sigue intacta
    TypeOrmModule.forFeature([User]),
    
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}