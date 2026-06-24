import { Id } from 'src/shared/value-objects/id.vo';

export class ApplicationId extends Id {
  constructor(value: string) {
    super(value);
  }
}
