import { DomainException } from '../exceptions/domain.exception';

export abstract class Id {
  constructor(public readonly value: string) {
    if (!value) throw new DomainException('ID_EMPTY', 'Id cannot be empty');
  }

  equals(other: Id): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }
}
