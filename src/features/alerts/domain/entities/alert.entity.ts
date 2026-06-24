import { AlertStatus } from 'src/features/alert-statuses/domain/entities/alert-status.entity';
import { Application } from 'src/features/applications/domain/entities/application.entity';
import { Event } from 'src/features/events/domain/entities/event.entity';
import { SeverityLevel } from 'src/features/severity-levels/domain/entities/severity-level.entity';
import { AlertId } from '../value-objects/alert-id.vo';

export interface AlertProps {
  id: AlertId;
  severityId: number;
  statusId: number;
  applicationId: string;
  sourceEventId: string;
  createdAt: Date;
  
  
  sourceEvent?: Event;
  severity?: SeverityLevel;
  status?: AlertStatus;
  application?: Application;
}

export class Alert {
  constructor(private readonly props: AlertProps) {
    this.props = Object.freeze({ ...props });
  }

  static create(props: Omit<AlertProps, 'id' | 'createdAt'>): Alert {
    return new Alert({
      ...props,
      id: new AlertId(crypto.randomUUID()),
      createdAt: new Date(),
    });
  }

  getId(): AlertId {
    return this.props.id;
  }

  getStatusId(): number {
    return this.props.statusId;
  }

  setStatusId(statusId: number): void {
    this.props.statusId = statusId;
  }

  getStatus(): AlertStatus | undefined {
    return this.props.status;
  }

  getSeverity(): SeverityLevel | undefined {
    return this.props.severity;
  }

  getApplication(): Application | undefined {
    return this.props.application;
  }

  getSourceEvent(): Event | undefined {
    return this.props.sourceEvent;
  }

  toPrimitives(): AlertProps {
    return this.props;
  }
}
