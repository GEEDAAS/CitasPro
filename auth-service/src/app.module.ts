import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { User } from './user.entity';
import { AuthModule } from './auth/auth.module'; // Importamos tu nuevo módulo

@Module({
  imports: [
    // 1. Lector de variables de entorno (.env)
    ConfigModule.forRoot({
      isGlobal: true, 
      envFilePath: '../.env',
    }),
    
    // 2. Conexión segura a PostgreSQL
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
        entities: [User],
        synchronize: true, // Cambiar a false en producción final
      }),
    }),
    
    // 3. Cargamos tu nuevo módulo de autenticación
    AuthModule,
  ],
  controllers: [], // Queda vacío porque las rutas ahora viven en AuthModule
  providers: [],   // Queda vacío porque la lógica ahora vive en AuthModule
})
export class AppModule {}