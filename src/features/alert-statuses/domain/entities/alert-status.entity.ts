export interface AlertStatusProps {
  id: number;
  name: string;
  code: string;
  isActive: boolean;
}

export class AlertStatusEntity {
  private readonly props: AlertStatusProps;

  constructor(props: AlertStatusProps) {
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

  toPrimitives(): AlertStatusProps {
    return { ...this.props };
  }
}
