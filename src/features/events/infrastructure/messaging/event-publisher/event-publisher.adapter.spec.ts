import { EventRegisteredDomainEvent } from '../../../domain/events/event-registered.domain-event';
import { EventPublisherAdapter } from './event-publisher.adapter';

describe('EventPublisherAdapter', () => {
  const mockAlertsQueue = { add: jest.fn() };
  const mockEventsQueue = { add: jest.fn() };
  let adapter: EventPublisherAdapter;

  beforeEach(() => {
    jest.clearAllMocks();
    adapter = new EventPublisherAdapter(
      mockAlertsQueue as any,
      mockEventsQueue as any,
    );
  });

  describe('publish()', () => {
    it('encola alerta en la cola alerts', async () => {
      const event = new EventRegisteredDomainEvent('ev-1', 'trace-1', 'app-1', 3);
      mockAlertsQueue.add.mockResolvedValue({});

      await adapter.publish(event);

      expect(mockAlertsQueue.add).toHaveBeenCalledWith('evaluate', {
        eventId: 'ev-1',
        severityId: 3,
        applicationId: 'app-1',
      });
    });

    it('no lanza error si la cola de alertas falla', async () => {
      const event = new EventRegisteredDomainEvent('ev-2', 'trace-2', 'app-2', 5);
      mockAlertsQueue.add.mockRejectedValue(new Error('Queue unavailable'));

      await expect(adapter.publish(event)).resolves.toBeUndefined();
    });
  });

  describe('publishStatsRefresh()', () => {
    it('encola refresh-stats con deduplicación', async () => {
      mockEventsQueue.add.mockResolvedValue({});

      await adapter.publishStatsRefresh('ev-3', 'app-3', 2);

      expect(mockEventsQueue.add).toHaveBeenCalledWith(
        'refresh-stats',
        { eventId: 'ev-3', applicationId: 'app-3', severityId: 2 },
        { jobId: 'events-stats-refresh', delay: 3000 },
      );
    });

    it('no lanza error si la cola de stats falla', async () => {
      mockEventsQueue.add.mockRejectedValue(new Error('Queue unavailable'));

      await expect(
        adapter.publishStatsRefresh('ev-4', 'app-4', 1),
      ).resolves.toBeUndefined();
    });
  });
});
