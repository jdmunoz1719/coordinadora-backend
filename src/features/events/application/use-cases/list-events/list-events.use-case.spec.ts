import { ListEventsUseCase } from './list-events.use-case';

describe('ListEventsUseCase', () => {
  const mockRepo = { findAll: jest.fn() };
  let useCase: ListEventsUseCase;

  beforeEach(() => {
    jest.clearAllMocks();
    useCase = new ListEventsUseCase(mockRepo as any);
  });

  it('delega al repositorio con el filtro recibido', async () => {
    const filter = { page: 1, limit: 10 };
    const expected = { data: [], total: 0, page: 1, limit: 10 };
    mockRepo.findAll.mockResolvedValue(expected);

    const result = await useCase.execute(filter as any);

    expect(mockRepo.findAll).toHaveBeenCalledWith(filter);
    expect(result).toEqual(expected);
  });

  it('propaga el error del repositorio', async () => {
    mockRepo.findAll.mockRejectedValue(new Error('DB error'));
    await expect(useCase.execute({ page: 1, limit: 10 } as any)).rejects.toThrow('DB error');
  });
});
