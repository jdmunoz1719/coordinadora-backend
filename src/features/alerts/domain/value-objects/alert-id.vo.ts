import { Id } from 'src/shared/value-objects/id.vo';

export class AlertId extends Id<'AlertId'> {
  constructor(value: string) {
    super(value);
  }

  static generate(): AlertId {
    return new AlertId(crypto.randomUUID());
  }
}
