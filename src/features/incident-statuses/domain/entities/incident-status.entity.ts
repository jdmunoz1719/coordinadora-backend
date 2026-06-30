export interface IncidentStatusProps {
  id: number;
  name: string;
  code: string;
  isActive: boolean;
  color?: string;
  description?: string;
  sequence?: number;
  allowTransitionsTo?: string;
}

export class IncidentStatusEntity {
  private readonly props: IncidentStatusProps;

  constructor(props: IncidentStatusProps) {
    this.props = Object.freeze({ ...props });
  }

  getId(): number {
    return this.props.id;
  }

  getName(): string {
    return this.props.name;
  }

  getCode(): string {
    return this.props.code;
  }

  isActiveStatus(): boolean {
    return this.props.isActive;
  }

  getColor(): string | undefined {
    return this.props.color;
  }

  getDescription(): string | undefined {
    return this.props.description;
  }

  getAllowTransitionsTo(): string[] | undefined {
    return this.props.allowTransitionsTo
      ? JSON.parse(this.props.allowTransitionsTo)
      : undefined;
  }

  toPrimitives(): IncidentStatusProps {
    return { ...this.props };
  }
}
