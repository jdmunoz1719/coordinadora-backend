export interface SeverityLevelProps {
  isAlertable: boolean;
  isActive: boolean;
  createdAt: Date;
  color: string;
  name: string;
  code: string;
  id: number;
}

export class SeverityLevelEntity {
  private readonly props: SeverityLevelProps;

  constructor(props: SeverityLevelProps) {
    this.props = Object.freeze({ ...props }); // make props immutable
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

  getColor(): string {
    return this.props.color;
  }

  isAlertable(): boolean {
    return this.props.isAlertable;
  }

  isActiveStatus(): boolean {
    return this.props.isActive;
  }

  toPrimitives() {
    return this.props;
  }
}
