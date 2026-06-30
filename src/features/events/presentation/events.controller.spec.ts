import { Test, TestingModule } from '@nestjs/testing';
import { CreateEventUseCase } from '../application/use-cases/create-event/create-event.use-case';
import { ListEventsUseCase } from '../application/use-cases/list-events.use-case';
import { ListTotalEventsByApplicationUseCase } from '../application/use-cases/list-total-events-by-application/list-total-events-by-application.use-case';
import { ListTotalEventsBySeverityUseCase } from '../application/use-cases/list-total-events-by-severity.use-case';
import { EventsController } from './events.controller';

const mockCreateUseCase = { execute: jest.fn() };
const mockListUseCase = { execute: jest.fn() };
const mockListByAppUseCase = { execute: jest.fn() };
const mockListBySeverityUseCase = { execute: jest.fn() };

describe('EventsController', () => {
  let controller: EventsController;

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EventsController],
      providers: [
        { provide: CreateEventUseCase, useValue: mockCreateUseCase },
        { provide: ListEventsUseCase, useValue: mockListUseCase },
        { provide: ListTotalEventsByApplicationUseCase, useValue: mockListByAppUseCase },
        { provide: ListTotalEventsBySeverityUseCase, useValue: mockListBySeverityUseCase },
      ],
    }).compile();

    controller = module.get<EventsController>(EventsController);
  });

  describe('findAll()', () => {
    it('delega a ListEventsUseCase con el filtro recibido', async () => {
      const filter = { page: 1, limit: 10 } as any;
      const expected = { data: [], total: 0, page: 1, limit: 10 };
      mockListUseCase.execute.mockResolvedValue(expected);

      const result = await controller.findAll(filter);

      expect(mockListUseCase.execute).toHaveBeenCalledWith(filter);
      expect(result).toEqual(expected);
    });
  });

  describe('totalEventsByApplication()', () => {
    it('delega a ListTotalEventsByApplicationUseCase', async () => {
      const expected = [{ applicationId: 'a', applicationName: 'A', totalEvents: 5 }];
      mockListByAppUseCase.execute.mockResolvedValue(expected);

      const result = await controller.totalEventsByApplication();

      expect(mockListByAppUseCase.execute).toHaveBeenCalledTimes(1);
      expect(result).toEqual(expected);
    });
  });

  describe('totalEventsBySeverity()', () => {
    it('delega a ListTotalEventsBySeverityUseCase', async () => {
      const expected = [{ severityId: 1, severityName: 'CRITICAL', color: '#f00', totalEvents: 2 }];
      mockListBySeverityUseCase.execute.mockResolvedValue(expected);

      const result = await controller.totalEventsBySeverity();

      expect(mockListBySeverityUseCase.execute).toHaveBeenCalledTimes(1);
      expect(result).toEqual(expected);
    });
  });

  describe('create()', () => {
    it('delega a CreateEventUseCase y retorna el ID', async () => {
      const dto = {
        applicationId: 'app-1',
        eventTypeId: 1,
        severityId: 2,
        description: 'Error',
        traceId: 'trace-1',
        occurredAt: '2026-06-26T00:00:00Z',
      } as any;
      const expectedId = 'uuid-generated';
      mockCreateUseCase.execute.mockResolvedValue(expectedId);

      const result = await controller.create(dto);

      expect(mockCreateUseCase.execute).toHaveBeenCalledWith(dto);
      expect(result).toBe(expectedId);
    });

    it('propaga el error del use case', async () => {
      mockCreateUseCase.execute.mockRejectedValue(new Error('Validation error'));
      await expect(controller.create({} as any)).rejects.toThrow('Validation error');
    });
  });
});
