export class EventTypeRef {
  readonly id: number;
  readonly name: string;

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }

  static create(id: number, name: string): EventTypeRef {
    return new EventTypeRef(id, name);
  }

  equals(other: EventTypeRef): boolean {
    return this.id === other.id;
  }
}
