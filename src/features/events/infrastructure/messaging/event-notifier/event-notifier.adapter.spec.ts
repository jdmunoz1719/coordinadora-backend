import { EventNotifierAdapter } from './event-notifier.adapter';

describe('EventNotifierAdapter', () => {
  const mockNotifier = { emit: jest.fn() };
  let adapter: EventNotifierAdapter;

  beforeEach(() => {
    jest.clearAllMocks();
    adapter = new EventNotifierAdapter(mockNotifier as any);
  });

  it('emite event:registered con los campos correctos', async () => {
    const notification = {
      eventId: 'ev-1',
      traceId: 'trace-1',
      severityId: 3,
      severityCode: 'HIGH',
      isAlertable: true,
      applicationId: 'app-1',
    };

    await adapter.notify(notification as any);

    expect(mockNotifier.emit).toHaveBeenCalledWith('event:registered', {
      eventId: 'ev-1',
      traceId: 'trace-1',
      severityId: 3,
      severityCode: 'HIGH',
      isAlertable: true,
      applicationId: 'app-1',
    });
  });

  it('llama a emit exactamente una vez por notificación', async () => {
    await adapter.notify({ eventId: 'x', traceId: 't', severityId: 1, severityCode: 'LOW', isAlertable: false, applicationId: 'a' } as any);
    expect(mockNotifier.emit).toHaveBeenCalledTimes(1);
  });
});
