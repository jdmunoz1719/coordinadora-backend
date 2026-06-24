import { IncidentEvent } from '../../domain/entities/incident-event.entity';

export abstract class IIncidentEventRepository {
  abstract create(incidentEvent: IncidentEvent): Promise<void>;
  abstract findByIncidentId(incidentId: string): Promise<IncidentEvent[]>;
  abstract findByEventId(eventId: string): Promise<IncidentEvent[]>;
  abstract deleteByIncidentAndEvent(incidentId: string, eventId: string): Promise<void>;
}
