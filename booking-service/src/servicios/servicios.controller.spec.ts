import { Test, TestingModule } from '@nestjs/testing';
import { ServiciosController } from './servicios.controller';
import { ServiciosService } from './servicios.service';

describe('ServiciosController', () => {
  let controller: ServiciosController;

  // Simulamos (Mock) el servicio para no tocar la base de datos real en las pruebas
  const mockServiciosService = {
    findAll: jest.fn(() => []),
    create: jest.fn((dto) => ({ id_servicio: '123', ...dto })),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ServiciosController],
      providers: [
        {
          provide: ServiciosService,
          useValue: mockServiciosService,
        },
      ],
    }).compile();

    controller = module.get<ServiciosController>(ServiciosController);
  });

  it('debería estar definido', () => {
    expect(controller).toBeDefined();
  });

  it('debería retornar un arreglo de servicios', async () => {
    expect(await controller.findAll()).toEqual([]);
  });
});