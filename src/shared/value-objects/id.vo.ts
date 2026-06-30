import { DomainException } from '../exceptions/domain.exception';

export abstract class Id<TBrand extends string> {
  constructor(public readonly value: string) {
    if (!value?.trim())
      throw new DomainException('ID_EMPTY', 'Id cannot be empty');
  }

  equals(other: Id<TBrand>): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }
}
