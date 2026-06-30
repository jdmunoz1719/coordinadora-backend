import { Id } from 'src/shared/value-objects/id.vo';

export class IncidentId extends Id<'IncidentId'> {
  constructor(value: string) {
    super(value);
  }

  static generate(): IncidentId {
    return new IncidentId(crypto.randomUUID());
  }
}
