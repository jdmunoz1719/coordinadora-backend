import { DomainEvent } from 'src/shared/domain/domain-event.base';

export class EventRegisteredDomainEvent extends DomainEvent {
  constructor(
    aggregateId: string,
    public readonly traceId: string,
    public readonly applicationId: string,
    public readonly severityId: number,
  ) {
    super(aggregateId);
  }
}
