export interface UserProps {
  id: string;
  email: string;
  name: string;
  isActive: boolean;
}

export class UserEntity {
  private readonly props: UserProps;

  constructor(props: UserProps) {
    this.props = Object.freeze({ ...props });
  }

  getId(): string {
    return this.props.id;
  }

  getEmail(): string {
    return this.props.email;
  }

  getName(): string {
    return this.props.name;
  }

  isActiveStatus(): boolean {
    return this.props.isActive;
  }

  toPrimitives(): UserProps {
    return { ...this.props };
  }
}
