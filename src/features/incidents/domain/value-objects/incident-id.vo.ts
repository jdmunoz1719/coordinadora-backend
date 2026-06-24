import { Id } from 'src/shared/value-objects/id.vo';

export class IncidentId extends Id {
  constructor(value: string) {
    super(value);
  }
}
