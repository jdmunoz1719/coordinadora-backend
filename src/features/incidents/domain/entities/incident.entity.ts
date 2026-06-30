import { IncidentId } from '../value-objects/incident-id.vo';

export interface IncidentProps {
  currentStatusId: number;
  applicationId: string;
  assignedToId?: string;
  description: string;
  severityId: number;
  createdAt: Date;
  id: IncidentId;
  title: string;
}

export class IncidentEntity {
  private readonly props: IncidentProps;

  constructor(props: IncidentProps) {
    this.props = Object.freeze({ ...props });
  }

  static create(
    props: Omit<IncidentProps, 'id' | 'createdAt'>,
  ): IncidentEntity {
    return new IncidentEntity({
      ...props,
      id: IncidentId.generate(),
      createdAt: new Date(),
    });
  }

  getId(): IncidentId {
    return this.props.id;
  }

  toPrimitives(): IncidentProps {
    return { ...this.props };
  }
}
