import { Alert } from 'src/features/alerts/domain/entities/alert.entity';
import { Application } from 'src/features/applications/domain/entities/application.entity';
import { EventType } from 'src/features/event-types/domain/entities/event-type.entity';
import { IncidentEvent } from 'src/features/incident-events/domain/entities/incident-event.entity';
import { SeverityLevel } from 'src/features/severity-levels/domain/entities/severity-level.entity';
import { EventId } from '../value-objects/event-id.vo';

export interface EventProps {
  applicationId: string;
  description: string;
  eventTypeId: number;
  severityId: number;
  occurredAt: Date;
  createdAt: Date;
  traceId: string;
  id: EventId;

  // Owning-side relations (FK)
  application?: Application;
  severity?: SeverityLevel;
  eventType?: EventType;

  // Inverse relations (hydrated on demand by repository)
  incidentEvents?: IncidentEvent[];
  alerts?: Alert[];
}

export class Event {
  private readonly props: EventProps;

  constructor(props: EventProps) {
    this.props = Object.freeze({ ...props }); // make props immutable
  }

  static create(props: Omit<EventProps, 'id' | 'createdAt'>): Event {
    return new Event({
      ...props,
      id: new EventId(crypto.randomUUID()),
      createdAt: new Date(),
    });
  }

  getId(): EventId {
    return this.props.id;
  }

  getApplicationId(): string {
    return this.props.applicationId;
  }

  getTraceId(): string {
    return this.props.traceId;
  }

  getOccurredAt(): Date {
    return this.props.occurredAt;
  }

  getIncidentEvents(): IncidentEvent[] | undefined {
    return this.props.incidentEvents;
  }

  getAlerts(): Alert[] | undefined {
    return this.props.alerts;
  }

  toPrimitives(): EventProps {
    return { ...this.props };
  }
}
