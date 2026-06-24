import { Application } from 'src/features/applications/domain/entities/application.entity';
import { IncidentEvent } from 'src/features/incident-events/domain/entities/incident-event.entity';
import { IncidentStatus } from 'src/features/incident-statuses/domain/entities/incident-status.entity';
import { SeverityLevel } from 'src/features/severity-levels/domain/entities/severity-level.entity';
import { User } from 'src/features/users/domain/entities/user.entity';
import { IncidentId } from '../value-objects/incident-id.vo';
import { IncidentStatusHistory } from './incident-status-history.entity';

export interface IncidentProps {
  id: IncidentId;
  title: string;
  description: string;
  applicationId: string;
  application?: Application;
  severityId: number;
  severity?: SeverityLevel;
  status?: IncidentStatus;
  assignedToId?: string;
  assignedTo?: User;
  createdAt: Date;
  // Child relations (hydrated on demand by repository)
  events?: IncidentEvent[];
  statusHistory?: IncidentStatusHistory[];
}

export class Incident {
  private readonly props: IncidentProps;

  constructor(props: IncidentProps) {
    this.props = Object.freeze({ ...props });
  }

  static create(
    props: Omit<IncidentProps, 'id' | 'createdAt'>,
  ): Incident {
    return new Incident({
      ...props,
      id: new IncidentId(crypto.randomUUID()),
      createdAt: new Date(),
    });
  }

  getId(): IncidentId {
    return this.props.id;
  }

  getStatus(): IncidentStatus | undefined {
    return this.props.status;
  }

  getSeverity(): SeverityLevel | undefined {
    return this.props.severity;
  }

  getEvents(): IncidentEvent[] | undefined {
    return this.props.events;
  }

  getStatusHistory(): IncidentStatusHistory[] | undefined {
    return this.props.statusHistory;
  }

  assign(userId: string): void {
    this.props.assignedToId = userId;
  }

  toPrimitives(): IncidentProps {
    return { ...this.props };
  }
}
