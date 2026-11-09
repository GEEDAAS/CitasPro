import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from './user.entity';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        AppService,
        {
          // Le damos un simulador vacío para que el controlador no falle al iniciar
          provide: getRepositoryToken(User),
          useValue: {
            create: jest.fn(),
            save: jest.fn(),
          }, 
        },
      ],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  it('debería estar definido', () => {
    expect(appController).toBeDefined();
  });
});