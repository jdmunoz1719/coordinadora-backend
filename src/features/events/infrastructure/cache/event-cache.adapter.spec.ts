import { EventCacheAdapter } from './event-cache.adapter';

const APP_KEY = 'events:total-by-application';
const SEV_KEY = 'events:total-by-severity';

const byAppData = [{ applicationId: 'a', applicationName: 'App A', totalEvents: 3 }];
const bySeverityData = [{ severityId: 1, severityName: 'CRITICAL', color: '#f00', totalEvents: 2 }];

describe('EventCacheAdapter', () => {
  const mockRedis = {
    get: jest.fn(),
    set: jest.fn(),
  };
  let adapter: EventCacheAdapter;

  beforeEach(() => {
    jest.clearAllMocks();
    adapter = new EventCacheAdapter(mockRedis as any);
  });

  // ─── getTotalByApplication ────────────────────────────────────────────────

  describe('getTotalByApplication()', () => {
    it('retorna los datos cuando redis tiene la key', async () => {
      mockRedis.get.mockResolvedValue(byAppData);
      const result = await adapter.getTotalByApplication();
      expect(mockRedis.get).toHaveBeenCalledWith(APP_KEY);
      expect(result).toEqual(byAppData);
    });

    it('retorna null cuando redis retorna undefined', async () => {
      mockRedis.get.mockResolvedValue(undefined);
      const result = await adapter.getTotalByApplication();
      expect(result).toBeNull();
    });
  });

  // ─── setTotalByApplication ────────────────────────────────────────────────

  describe('setTotalByApplication()', () => {
    it('llama a redis.set con la key correcta y los datos', async () => {
      mockRedis.set.mockResolvedValue(undefined);
      await adapter.setTotalByApplication(byAppData);
      expect(mockRedis.set).toHaveBeenCalledWith(APP_KEY, byAppData);
    });
  });

  // ─── getTotalBySeverity ───────────────────────────────────────────────────

  describe('getTotalBySeverity()', () => {
    it('retorna los datos cuando redis tiene la key', async () => {
      mockRedis.get.mockResolvedValue(bySeverityData);
      const result = await adapter.getTotalBySeverity();
      expect(mockRedis.get).toHaveBeenCalledWith(SEV_KEY);
      expect(result).toEqual(bySeverityData);
    });

    it('retorna null cuando redis retorna undefined', async () => {
      mockRedis.get.mockResolvedValue(undefined);
      const result = await adapter.getTotalBySeverity();
      expect(result).toBeNull();
    });
  });

  // ─── setTotalBySeverity ───────────────────────────────────────────────────

  describe('setTotalBySeverity()', () => {
    it('llama a redis.set con la key correcta y los datos', async () => {
      mockRedis.set.mockResolvedValue(undefined);
      await adapter.setTotalBySeverity(bySeverityData);
      expect(mockRedis.set).toHaveBeenCalledWith(SEV_KEY, bySeverityData);
    });
  });
});
