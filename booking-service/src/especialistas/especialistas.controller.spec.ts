import { Test, TestingModule } from '@nestjs/testing';
import { EspecialistasController } from './especialistas.controller';
import { EspecialistasService } from './especialistas.service';

describe('EspecialistasController', () => {
  let controller: EspecialistasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EspecialistasController],
      providers: [EspecialistasService],
    }).compile();

    controller = module.get<EspecialistasController>(EspecialistasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
