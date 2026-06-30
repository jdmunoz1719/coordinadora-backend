import { CreateEventUseCase } from './create-event.use-case';
import { ApplicationException } from 'src/shared/exceptions/application.exception';

const validDto = {
  applicationId: 'app-1',
  eventTypeId: 1,
  severityId: 2,
  description: 'NullPointerException',
  traceId: 'trace-abc',
  occurredAt: '2026-06-26T00:00:00Z',
};

const mockSeverity = { isAlertable: jest.fn().mockReturnValue(false) };

const mockMetrics = {
  totalResolvedIncidents: 8,
  totalOpenedIncidents: 3,
  totalEvents: 10,
  totalAlerts: 5,
};

describe('CreateEventUseCase', () => {
  let useCase: CreateEventUseCase;

  const mockSeverityRepo = { findById: jest.fn() };
  const mockAppRepo = { existsById: jest.fn() };
  const mockEventTypeRepo = { existsById: jest.fn() };
  const mockEventRepo = {
    create: jest.fn(),
    totalEventsByApplication: jest.fn(),
    totalEventsBySeverity: jest.fn(),
  };
  const mockPublisher = { publish: jest.fn() };
  const mockEventCache = {
    getTotalByApplication: jest.fn(),
    getTotalBySeverity: jest.fn(),
    setTotalByApplication: jest.fn(),
    setTotalBySeverity: jest.fn(),
  };
  const mockMetricsCache = {
    getDashboard: jest.fn(),
    setDashboard: jest.fn(),
    invalidate: jest.fn(),
  };
  const mockNotifier = { emit: jest.fn() };

  beforeEach(() => {
    jest.clearAllMocks();
    useCase = new CreateEventUseCase(
      mockSeverityRepo as any,
      mockAppRepo as any,
      mockEventTypeRepo as any,
      mockEventRepo as any,
      mockPublisher as any,
      mockEventCache as any,
      mockMetricsCache as any,
      mockNotifier as any,
    );

    mockAppRepo.existsById.mockResolvedValue(true);
    mockEventTypeRepo.existsById.mockResolvedValue(true);
    mockSeverityRepo.findById.mockResolvedValue(mockSeverity);
    mockSeverity.isAlertable.mockReturnValue(false);
    mockEventRepo.create.mockResolvedValue(undefined);
    mockPublisher.publish.mockResolvedValue(undefined);
    mockEventCache.getTotalByApplication.mockResolvedValue(null);
    mockEventCache.getTotalBySeverity.mockResolvedValue(null);
    mockMetricsCache.getDashboard.mockResolvedValue(null);
    mockMetricsCache.invalidate.mockResolvedValue(undefined);
  });

  // ─── Happy path ───────────────────────────────────────────────────────────

  it('retorna un ID de string no vacío al crear el evento', async () => {
    const id = await useCase.execute(validDto);
    expect(typeof id).toBe('string');
    expect(id.length).toBeGreaterThan(0);
  });

  it('llama a create() del repositorio una vez', async () => {
    await useCase.execute(validDto);
    expect(mockEventRepo.create).toHaveBeenCalledTimes(1);
  });

  it('publica el domainEvent cuando isAlertable=true', async () => {
    mockSeverity.isAlertable.mockReturnValue(true);
    await useCase.execute(validDto);
    expect(mockPublisher.publish).toHaveBeenCalledTimes(1);
    const [domainEvent] = mockPublisher.publish.mock.calls[0];
    expect(domainEvent.isAlertable).toBe(true);
  });

  it('publica el domainEvent con isAlertable=false cuando la severidad no es alertable', async () => {
    mockSeverity.isAlertable.mockReturnValue(false);
    await useCase.execute(validDto);
    // el entity siempre genera el domainEvent; publisher decide qué hacer con isAlertable
    expect(mockPublisher.publish).toHaveBeenCalledTimes(1);
    const [domainEvent] = mockPublisher.publish.mock.calls[0];
    expect(domainEvent.isAlertable).toBe(false);
  });

  // ─── Validación de maestros ───────────────────────────────────────────────

  it('lanza ApplicationException con código APPLICATION_NOT_FOUND si la aplicación no existe', async () => {
    mockAppRepo.existsById.mockResolvedValue(false);
    await expect(useCase.execute(validDto)).rejects.toThrow(ApplicationException);
    await expect(useCase.execute(validDto)).rejects.toMatchObject({ code: 'APPLICATION_NOT_FOUND' });
  });

  it('lanza ApplicationException con código EVENT_TYPE_NOT_FOUND si el tipo de evento no existe', async () => {
    mockEventTypeRepo.existsById.mockResolvedValue(false);
    await expect(useCase.execute(validDto)).rejects.toMatchObject({ code: 'EVENT_TYPE_NOT_FOUND' });
  });

  it('lanza ApplicationException con código SEVERITY_NOT_FOUND si la severidad no existe', async () => {
    mockSeverityRepo.findById.mockResolvedValue(null);
    await expect(useCase.execute(validDto)).rejects.toMatchObject({ code: 'SEVERITY_NOT_FOUND' });
  });

  it('no llama a create() del repositorio si la validación falla', async () => {
    mockAppRepo.existsById.mockResolvedValue(false);
    await expect(useCase.execute(validDto)).rejects.toThrow();
    expect(mockEventRepo.create).not.toHaveBeenCalled();
  });

  // ─── Cache: todos en null ─────────────────────────────────────────────────

  it('llama a invalidate() de metricsCache cuando no hay métricas en cache', async () => {
    mockMetricsCache.getDashboard.mockResolvedValue(null);
    await useCase.execute(validDto);
    expect(mockMetricsCache.invalidate).toHaveBeenCalledTimes(1);
    expect(mockMetricsCache.setDashboard).not.toHaveBeenCalled();
  });

  it('no actualiza caches de eventos cuando están vacíos', async () => {
    await useCase.execute(validDto);
    expect(mockEventCache.setTotalByApplication).not.toHaveBeenCalled();
    expect(mockEventCache.setTotalBySeverity).not.toHaveBeenCalled();
  });

  it('no emite metrics:updated cuando no hay métricas en cache', async () => {
    await useCase.execute(validDto);
    expect(mockNotifier.emit).not.toHaveBeenCalled();
  });

  // ─── Cache: byApplication existe ─────────────────────────────────────────

  it('actualiza cache de totalByApplication cuando existe', async () => {
    const cachedByApp = [{ applicationId: 'a', applicationName: 'A', totalEvents: 3 }];
    const freshByApp = [{ applicationId: 'a', applicationName: 'A', totalEvents: 4 }];
    mockEventCache.getTotalByApplication.mockResolvedValue(cachedByApp);
    mockEventRepo.totalEventsByApplication.mockResolvedValue(freshByApp);

    await useCase.execute(validDto);

    expect(mockEventRepo.totalEventsByApplication).toHaveBeenCalledTimes(1);
    expect(mockEventCache.setTotalByApplication).toHaveBeenCalledWith(freshByApp);
  });

  // ─── Cache: bySeverity existe ─────────────────────────────────────────────

  it('actualiza cache de totalBySeverity cuando existe', async () => {
    const cachedBySeverity = [{ severityId: 1, severityName: 'CRITICAL', color: '#f00', totalEvents: 2 }];
    const freshBySeverity = [{ severityId: 1, severityName: 'CRITICAL', color: '#f00', totalEvents: 3 }];
    mockEventCache.getTotalBySeverity.mockResolvedValue(cachedBySeverity);
    mockEventRepo.totalEventsBySeverity.mockResolvedValue(freshBySeverity);

    await useCase.execute(validDto);

    expect(mockEventRepo.totalEventsBySeverity).toHaveBeenCalledTimes(1);
    expect(mockEventCache.setTotalBySeverity).toHaveBeenCalledWith(freshBySeverity);
  });

  // ─── Cache: métricas existe ───────────────────────────────────────────────

  it('incrementa totalEvents en 1 y guarda en cache cuando las métricas están en cache', async () => {
    mockMetricsCache.getDashboard.mockResolvedValue(mockMetrics);
    mockMetricsCache.setDashboard.mockResolvedValue(undefined);

    await useCase.execute(validDto);

    expect(mockMetricsCache.setDashboard).toHaveBeenCalledWith({
      ...mockMetrics,
      totalEvents: mockMetrics.totalEvents + 1,
    });
    expect(mockMetricsCache.invalidate).not.toHaveBeenCalled();
  });

  it('emite metrics:updated con los valores actualizados cuando las métricas están en cache', async () => {
    mockMetricsCache.getDashboard.mockResolvedValue(mockMetrics);

    await useCase.execute(validDto);

    expect(mockNotifier.emit).toHaveBeenCalledWith('metrics:updated', {
      ...mockMetrics,
      totalEvents: mockMetrics.totalEvents + 1,
    });
  });

  it('no modifica otros campos de métricas al incrementar totalEvents', async () => {
    mockMetricsCache.getDashboard.mockResolvedValue(mockMetrics);

    await useCase.execute(validDto);

    const [, emitted] = mockNotifier.emit.mock.calls[0];
    expect(emitted.totalResolvedIncidents).toBe(mockMetrics.totalResolvedIncidents);
    expect(emitted.totalOpenedIncidents).toBe(mockMetrics.totalOpenedIncidents);
    expect(emitted.totalAlerts).toBe(mockMetrics.totalAlerts);
  });

  // ─── Cache: todos existen ─────────────────────────────────────────────────

  it('actualiza los tres caches en paralelo cuando todos existen', async () => {
    mockMetricsCache.getDashboard.mockResolvedValue(mockMetrics);
    mockEventCache.getTotalByApplication.mockResolvedValue([]);
    mockEventCache.getTotalBySeverity.mockResolvedValue([]);
    mockEventRepo.totalEventsByApplication.mockResolvedValue([]);
    mockEventRepo.totalEventsBySeverity.mockResolvedValue([]);

    await useCase.execute(validDto);

    expect(mockEventCache.setTotalByApplication).toHaveBeenCalledTimes(1);
    expect(mockEventCache.setTotalBySeverity).toHaveBeenCalledTimes(1);
    expect(mockMetricsCache.setDashboard).toHaveBeenCalledTimes(1);
    expect(mockNotifier.emit).toHaveBeenCalledTimes(1);
  });
});
