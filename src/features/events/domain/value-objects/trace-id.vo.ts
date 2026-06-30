import { Id } from 'src/shared/value-objects/id.vo';

export class TraceId extends Id<'TraceId'> {
  constructor(value: string) {
    super(value);
  }

  static fromString(value: string): TraceId {
    return new TraceId(value);
  }
}
