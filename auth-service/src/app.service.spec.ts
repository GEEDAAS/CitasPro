import { Test, TestingModule } from '@nestjs/testing';
import { AppService } from './app.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from './user.entity';

describe('AppService - Pruebas Unitarias', () => {
  let service: AppService;

  // 1. Simulamos la tabla de la base de datos
  const mockUserRepository = {
    create: jest.fn().mockImplementation((dto) => dto),
    save: jest.fn().mockImplementation((user) => Promise.resolve({ id_usuario: 'uuid-simulado', ...user })),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AppService,
        {
          provide: getRepositoryToken(User),
          useValue: mockUserRepository,
        },
      ],
    }).compile();

    service = module.get<AppService>(AppService);
  });

  // 2. Ejecutamos la prueba de tu función
  it('Debería registrar un usuario exitosamente', async () => {
    const resultado = await service.registrarUsuario('test@citapro.com', 'clave123', 'CLIENTE');
    
    expect(resultado).toEqual({
      id_usuario: 'uuid-simulado',
      correo: 'test@citapro.com',
      password_hash: 'clave123',
      rol: 'CLIENTE',
    });
    expect(mockUserRepository.create).toHaveBeenCalled();
    expect(mockUserRepository.save).toHaveBeenCalled();
  });
});