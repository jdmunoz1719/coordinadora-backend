import { ApplicationId } from '../value-objects/application-id.vo';

export interface ApplicationProps {
  id: ApplicationId;
  name: string;
  code: string;
  isActive: boolean;
  description?: string;
}

export class ApplicationEntity {
  private readonly props: ApplicationProps;

  constructor(props: ApplicationProps) {
    this.props = Object.freeze({ ...props });
  }

  getId(): ApplicationId {
    return this.props.id;
  }

  getName(): string {
    return this.props.name;
  }

  getCode(): string {
    return this.props.code;
  }

  getDescription(): string | undefined {
    return this.props.description;
  }

  isActiveStatus(): boolean {
    return this.props.isActive;
  }

  toPrimitives(): ApplicationProps {
    return { ...this.props };
  }
}
