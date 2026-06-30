import { DomainException } from 'src/shared/exceptions/domain.exception';

export class EventDescription {
  private static readonly MAX_LENGTH = 2000;

  constructor(public readonly value: string) {
    if (!value?.trim()) {
      throw new DomainException('DESCRIPTION_EMPTY', 'description cannot be empty');
    }
    if (value.length > EventDescription.MAX_LENGTH) {
      throw new DomainException(
        'DESCRIPTION_TOO_LONG',
        `description cannot exceed ${EventDescription.MAX_LENGTH} characters`,
      );
    }
  }
}
