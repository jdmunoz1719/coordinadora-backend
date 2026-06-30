import { DomainEvent } from 'src/shared/domain/domain-event.base';
import { DomainException } from 'src/shared/exceptions/domain.exception';
import { EventRegisteredDomainEvent } from '../events/event-registered.domain-event';
import { EventDescription } from '../value-objects/event-description.vo';
import { EventId } from '../value-objects/event-id.vo';
import { TraceId } from '../value-objects/trace-id.vo';

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export interface IEventPrimitives {
  id: string;
  applicationId: string;
  description: string;
  eventTypeId: number;
  severityId: number;
  occurredAt: Date;
  createdAt: Date;
  traceId: string;
}

interface IEventProps {
  id: EventId;
  applicationId: string;
  description: EventDescription;
  eventTypeId: number;
  severityId: number;
  occurredAt: Date;
  createdAt: Date;
  traceId: TraceId;
}

export class EventEntity {
  private readonly props: IEventProps;
  private readonly domainEvents: DomainEvent[] = [];

  constructor(props: IEventProps) {
    this.props = Object.freeze({ ...props });
  }

  static create(
    input: Omit<IEventPrimitives, 'id' | 'createdAt'> & { isAlertable: boolean },
  ): EventEntity {
    if (!UUID_REGEX.test(input.applicationId)) {
      throw new DomainException(
        'APPLICATION_ID_INVALID_FORMAT',
        'applicationId must be a valid UUID',
      );
    }
    if (!Number.isInteger(input.severityId) || input.severityId <= 0) {
      throw new DomainException(
        'SEVERITY_ID_INVALID',
        'severityId must be a positive integer',
      );
    }
    if (!Number.isInteger(input.eventTypeId) || input.eventTypeId <= 0) {
      throw new DomainException(
        'EVENT_TYPE_ID_INVALID',
        'eventTypeId must be a positive integer',
      );
    }

    const entity = new EventEntity({
      id: EventId.generate(),
      applicationId: input.applicationId,
      description: new EventDescription(input.description),
      eventTypeId: input.eventTypeId,
      severityId: input.severityId,
      occurredAt: input.occurredAt,
      createdAt: new Date(),
      traceId: new TraceId(input.traceId),
    });

    if (input.isAlertable) {
      entity.domainEvents.push(
        new EventRegisteredDomainEvent(
          entity.getId().value,
          input.traceId,
          input.applicationId,
          input.severityId,
        ),
      );
    }

    return entity;
  }

  pullDomainEvents(): DomainEvent[] {
    const events = [...this.domainEvents];
    this.domainEvents.length = 0;
    return events;
  }

  getId(): EventId {
    return this.props.id;
  }

  getApplicationId(): string {
    return this.props.applicationId;
  }

  getDescription(): string {
    return this.props.description.value;
  }

  getTraceId(): string {
    return this.props.traceId.value;
  }

  getOccurredAt(): Date {
    return this.props.occurredAt;
  }

  getSeverityId(): number {
    return this.props.severityId;
  }

  getEventTypeId(): number {
    return this.props.eventTypeId;
  }

  toPrimitives(): IEventPrimitives {
    return {
      id: this.props.id.value,
      applicationId: this.props.applicationId,
      description: this.props.description.value,
      eventTypeId: this.props.eventTypeId,
      severityId: this.props.severityId,
      occurredAt: this.props.occurredAt,
      createdAt: this.props.createdAt,
      traceId: this.props.traceId.value,
    };
  }
}
