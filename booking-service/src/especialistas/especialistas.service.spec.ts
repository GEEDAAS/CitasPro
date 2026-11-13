import { Test, TestingModule } from '@nestjs/testing';
import { EspecialistasService } from './especialistas.service';

describe('EspecialistasService', () => {
  let service: EspecialistasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EspecialistasService],
    }).compile();

    service = module.get<EspecialistasService>(EspecialistasService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
