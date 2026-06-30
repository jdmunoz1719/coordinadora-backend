import { Injectable } from '@nestjs/common';
import { EventRegisteredDomainEvent } from '../../domain/events/event-registered.domain-event';

@Injectable()
export abstract class IEventPublisher {
  abstract publish(event: EventRegisteredDomainEvent): Promise<void>;
  abstract publishStatsRefresh(
    eventId: string,
    applicationId: string,
    severityId: number,
  ): Promise<void>;
}
