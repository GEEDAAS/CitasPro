import { Test, TestingModule } from '@nestjs/testing';
import { EspecialistasController } from './especialistas.controller';
import { EspecialistasService } from './especialistas.service';

describe('EspecialistasController', () => {
  let controller: EspecialistasController;

  const mockEspecialistasService = {
    findAll: jest.fn(() => []),
    create: jest.fn((dto) => ({ id_especialista: '456', ...dto })),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EspecialistasController],
      providers: [
        {
          provide: EspecialistasService,
          useValue: mockEspecialistasService,
        },
      ],
    }).compile();

    controller = module.get<EspecialistasController>(EspecialistasController);
  });

  it('debería estar definido', () => {
    expect(controller).toBeDefined();
  });

  it('debería retornar un arreglo de especialistas', async () => {
    expect(await controller.findAll()).toEqual([]);
  });
});