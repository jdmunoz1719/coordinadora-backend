import { InjectQueue } from '@nestjs/bullmq';
import { Injectable, Logger } from '@nestjs/common';
import { Queue } from 'bullmq';
import { IEventPublisher } from '../../../application/ports/event-publisher.port';
import { EventRegisteredDomainEvent } from '../../../domain/events/event-registered.domain-event';

@Injectable()
export class EventPublisherAdapter implements IEventPublisher {
  private readonly logger = new Logger(EventPublisherAdapter.name);

  constructor(
    @InjectQueue('alerts') private readonly alertsQueue: Queue,
    @InjectQueue('events') private readonly eventsQueue: Queue,
  ) {}

  async publish(event: EventRegisteredDomainEvent): Promise<void> {
    try {
      await this.alertsQueue.add('evaluate', {
        eventId: event.aggregateId,
        severityId: event.severityId,
        applicationId: event.applicationId,
      });
      this.logger.debug(`Alert queued for event ${event.aggregateId}`);
    } catch (err) {
      this.logger.error(
        `Alert queue failed for event ${event.aggregateId}: ${err.message}`,
      );
    }
  }

  async publishStatsRefresh(
    eventId: string,
    applicationId: string,
    severityId: number,
  ): Promise<void> {
    try {
      await this.eventsQueue.add(
        'refresh-stats',
        { eventId, applicationId, severityId },
        { jobId: 'events-stats-refresh', delay: 3000 },
      );
      this.logger.debug(`Stats refresh queued for event ${eventId}`);
    } catch (err) {
      this.logger.error(
        `Stats refresh queue failed for event ${eventId}: ${err.message}`,
      );
    }
  }
}
