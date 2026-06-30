import { Id } from 'src/shared/value-objects/id.vo';

export class ApplicationId extends Id<'ApplicationId'> {
  constructor(value: string) {
    super(value);
  }
}
