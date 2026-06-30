
export interface IncidentStatusHistoryProps {
  changeReason?: string;
  statusId: number;
  incidentId: string;
  changedAt: Date;
  id: string;
}

export class IncidentStatusHistoryEntity {
  private readonly props: IncidentStatusHistoryProps;

  constructor(props: IncidentStatusHistoryProps) {
    this.props = Object.freeze({ ...props });
  }

  static create(
    props: Omit<IncidentStatusHistoryProps, 'id' | 'changedAt'>,
  ): IncidentStatusHistoryEntity {
    return new IncidentStatusHistoryEntity({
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

  getStatusId(): number {
    return this.props.statusId;
  }

  toPrimitives(): IncidentStatusHistoryProps {
    return { ...this.props };
  }
}
