export class ApplicationRef {
  readonly id: string;
  readonly name: string;

  constructor(id: string, name: string) {
    this.id = id;
    this.name = name;
  }

  static create(id: string, name: string): ApplicationRef {
    return new ApplicationRef(id, name);
  }

  equals(other: ApplicationRef): boolean {
    return this.id === other.id;
  }
}
