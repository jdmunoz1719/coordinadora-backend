import { AlertId } from '../value-objects/alert-id.vo';

export interface AlertProps {
  applicationId: string;
  sourceEventId: string;
  severityId: number;
  statusId: number;
  createdAt: Date;
  id: AlertId;
}

export class AlertEntity {
  constructor(private readonly props: AlertProps) {
    this.props = Object.freeze({ ...props });
  }

  static create(props: Omit<AlertProps, 'id' | 'createdAt'>): AlertEntity {
    return new AlertEntity({
      ...props,
      id: AlertId.generate(),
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

  toPrimitives(): AlertProps {
    return this.props;
  }
}
