import { ListTotalEventsBySeverityUseCase } from '../list-total-events-by-severity.use-case';

const mockData = [{ severityId: 1, severityName: 'CRITICAL', color: '#ff0000', totalEvents: 3 }];

describe('ListTotalEventsBySeverityUseCase', () => {
  const mockRepo = { totalEventsBySeverity: jest.fn() };
  const mockCache = {
    getTotalBySeverity: jest.fn(),
    setTotalBySeverity: jest.fn(),
  };
  let useCase: ListTotalEventsBySeverityUseCase;

  beforeEach(() => {
    jest.clearAllMocks();
    useCase = new ListTotalEventsBySeverityUseCase(mockRepo as any, mockCache as any);
  });

  it('retorna datos del cache cuando existe (cache hit)', async () => {
    mockCache.getTotalBySeverity.mockResolvedValue(mockData);

    const result = await useCase.execute();

    expect(result).toEqual(mockData);
    expect(mockRepo.totalEventsBySeverity).not.toHaveBeenCalled();
    expect(mockCache.setTotalBySeverity).not.toHaveBeenCalled();
  });

  it('consulta DB y guarda en cache cuando no existe (cache miss)', async () => {
    mockCache.getTotalBySeverity.mockResolvedValue(null);
    mockRepo.totalEventsBySeverity.mockResolvedValue(mockData);
    mockCache.setTotalBySeverity.mockResolvedValue(undefined);

    const result = await useCase.execute();

    expect(mockRepo.totalEventsBySeverity).toHaveBeenCalledTimes(1);
    expect(mockCache.setTotalBySeverity).toHaveBeenCalledWith(mockData);
    expect(result).toEqual(mockData);
  });

  it('propaga el error del repositorio en cache miss', async () => {
    mockCache.getTotalBySeverity.mockResolvedValue(null);
    mockRepo.totalEventsBySeverity.mockRejectedValue(new Error('DB error'));

    await expect(useCase.execute()).rejects.toThrow('DB error');
  });
});
