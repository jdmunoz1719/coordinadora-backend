import { Id } from 'src/shared/value-objects/id.vo';

export class EventId extends Id<'EventId'> {
  constructor(value: string) {
    super(value);
  }

  static generate(): EventId {
    return new EventId(crypto.randomUUID());
  }

  static fromString(value: string): EventId {
    return new EventId(value);
  }
}
