import { IncidentStatus } from 'src/features/incident-statuses/domain/entities/incident-status.entity';
import { User } from 'src/features/users/domain/entities/user.entity';
import { Incident } from './incident.entity';

export interface IncidentStatusHistoryProps {
  id: string;
  incidentId: string;
  previousStatusId?: number;
  newStatusId: number;
  changedById: string;
  changeReason?: string;
  changedAt: Date;
  // Relations (hydrated on demand by repository)
  incident?: Incident;
  previousStatus?: IncidentStatus;
  newStatus?: IncidentStatus;
  changedBy?: User;
}

export class IncidentStatusHistory {
  private readonly props: IncidentStatusHistoryProps;

  constructor(props: IncidentStatusHistoryProps) {
    this.props = Object.freeze({ ...props });
  }

  static create(
    props: Omit<IncidentStatusHistoryProps, 'id' | 'changedAt'>,
  ): IncidentStatusHistory {
    return new IncidentStatusHistory({
      ...props,
      id: crypto.randomUUID(),
      changedAt: new Date(),
    });
  }

  getId(): string {
    return this.props.id;
  }

  getIncidentId(): string {
    return this.props.incidentId;
  }

  getNewStatusId(): number {
    return this.props.newStatusId;
  }

  getNewStatus(): IncidentStatus | undefined {
    return this.props.newStatus;
  }

  getChangedBy(): User | undefined {
    return this.props.changedBy;
  }

  toPrimitives(): IncidentStatusHistoryProps {
    return { ...this.props };
  }
}
