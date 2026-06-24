import { Event } from 'src/features/events/domain/entities/event.entity';
import { Incident } from 'src/features/incidents/domain/entities/incident.entity';

export interface IncidentEventProps {
  incidentId: string;
  eventId: string;
  createdAt: Date;
  // Relations (hydrated on demand by repository)
  incident?: Incident;
  event?: Event;
}

export class IncidentEvent {
  constructor(private readonly props: IncidentEventProps) {
    this.props = Object.freeze({ ...props });
  }

  static create(incidentId: string, eventId: string): IncidentEvent {
    return new IncidentEvent({
      incidentId,
      eventId,
      createdAt: new Date(),
    });
  }

  getIncidentId(): string {
    return this.props.incidentId;
  }

  getEventId(): string {
    return this.props.eventId;
  }

  getIncident(): Incident | undefined {
    return this.props.incident;
  }

  getEvent(): Event | undefined {
    return this.props.event;
  }

  toPrimitives(): IncidentEventProps {
    return { ...this.props };
  }
}
