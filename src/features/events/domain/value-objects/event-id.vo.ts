import { Id } from 'src/shared/value-objects/id.vo';

export class EventId extends Id {
  constructor(value: string) {
    super(value);
  }

  static generate(): EventId {
    return new EventId(crypto.randomUUID());
  }
}
