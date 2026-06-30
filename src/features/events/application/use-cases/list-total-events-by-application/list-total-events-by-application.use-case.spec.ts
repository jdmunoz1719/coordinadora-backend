import { ListTotalEventsByApplicationUseCase } from './list-total-events-by-application.use-case';

const mockData = [{ applicationId: 'app-1', applicationName: 'App 1', totalEvents: 5 }];

describe('ListTotalEventsByApplicationUseCase', () => {
  const mockRepo = { totalEventsByApplication: jest.fn() };
  const mockCache = {
    getTotalByApplication: jest.fn(),
    setTotalByApplication: jest.fn(),
  };
  let useCase: ListTotalEventsByApplicationUseCase;

  beforeEach(() => {
    jest.clearAllMocks();
    useCase = new ListTotalEventsByApplicationUseCase(mockRepo as any, mockCache as any);
  });

  it('retorna datos del cache cuando existe (cache hit)', async () => {
    mockCache.getTotalByApplication.mockResolvedValue(mockData);

    const result = await useCase.execute();

    expect(result).toEqual(mockData);
    expect(mockRepo.totalEventsByApplication).not.toHaveBeenCalled();
    expect(mockCache.setTotalByApplication).not.toHaveBeenCalled();
  });

  it('consulta DB y guarda en cache cuando no existe (cache miss)', async () => {
    mockCache.getTotalByApplication.mockResolvedValue(null);
    mockRepo.totalEventsByApplication.mockResolvedValue(mockData);
    mockCache.setTotalByApplication.mockResolvedValue(undefined);

    const result = await useCase.execute();

    expect(mockRepo.totalEventsByApplication).toHaveBeenCalledTimes(1);
    expect(mockCache.setTotalByApplication).toHaveBeenCalledWith(mockData);
    expect(result).toEqual(mockData);
  });

  it('propaga el error del repositorio en cache miss', async () => {
    mockCache.getTotalByApplication.mockResolvedValue(null);
    mockRepo.totalEventsByApplication.mockRejectedValue(new Error('DB error'));

    await expect(useCase.execute()).rejects.toThrow('DB error');
  });
});
