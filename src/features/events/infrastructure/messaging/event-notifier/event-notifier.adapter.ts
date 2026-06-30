import { Injectable } from '@nestjs/common';
import {
  EventNotification,
  IEventNotifier,
} from 'src/features/events/application/ports/event-notifier.port';
import { DashboardNotifierService } from 'src/shared/services/dashboard-notifier.service';

@Injectable()
export class EventNotifierAdapter implements IEventNotifier {
  constructor(private readonly notifier: DashboardNotifierService) {}

  async notify(event: EventNotification): Promise<void> {
    this.notifier.emit('event:registered', {
      eventId: event.eventId,
      traceId: event.traceId,
      severityId: event.severityId,
      severityCode: event.severityCode,
      isAlertable: event.isAlertable,
      applicationId: event.applicationId,
    });
  }
}
