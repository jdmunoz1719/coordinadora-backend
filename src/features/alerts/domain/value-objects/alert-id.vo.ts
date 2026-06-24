import { Id } from 'src/shared/value-objects/id.vo';

export class AlertId extends Id {
  constructor(value: string) {
    super(value);
  }
}
