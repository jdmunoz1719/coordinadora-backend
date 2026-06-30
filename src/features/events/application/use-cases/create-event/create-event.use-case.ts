import { Injectable, Logger } from '@nestjs/common';
import { EventEntity } from 'src/features/events/domain/entities/event.entity';
import { EventRegisteredDomainEvent } from 'src/features/events/domain/events/event-registered.domain-event';
import { CreateEventDto } from '../../../presentation/dtos/create-event.dto';
import { IEventPublisher } from '../../ports/event-publisher.port';
import { IEventRepository } from '../../ports/event-repository.port';
import { IApplicationProviderPort } from '../../ports/providers/application-provider.port';
import { IEventTypeProviderPort } from '../../ports/providers/event-type-provider.port';
import { ISeverityLevelProviderPort } from '../../ports/providers/severity-level-provider.port';

@Injectable()
export class CreateEventUseCase {
  private readonly logger = new Logger(CreateEventUseCase.name);

  constructor(
    private eventRepository: IEventRepository,
    private eventPublisher: IEventPublisher,
    private severityLevelProvider: ISeverityLevelProviderPort,
    private applicationProvider: IApplicationProviderPort,
    private eventTypeProvider: IEventTypeProviderPort,
  ) {}

  async execute(dto: CreateEventDto): Promise<string> {
    const [isAlertable] = await Promise.all([
      this.severityLevelProvider.isAlertable(dto.severityId),
      this.applicationProvider.validate(dto.applicationId),
      this.eventTypeProvider.validate(dto.eventTypeId),
    ]);

    const event = EventEntity.create({
      occurredAt: new Date(dto.occurredAt),
      applicationId: dto.applicationId,
      eventTypeId: dto.eventTypeId,
      description: dto.description,
      severityId: dto.severityId,
      traceId: dto.traceId,
      isAlertable,
    });

    await this.eventRepository.create(event);

    const domainEvents = event.pullDomainEvents();
    for (const domainEvent of domainEvents) {
      await this.eventPublisher.publish(
        domainEvent as EventRegisteredDomainEvent,
      );
    }

    return event.getId().toString();
  }
}
