export interface EventTypeProps {
  id: number;
  name: string;
  code: string;
  isActive: boolean;
}

export class EventType {
  private readonly props: EventTypeProps;

  constructor(props: EventTypeProps) {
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

  toPrimitives(): EventTypeProps {
    return { ...this.props };
  }
}
