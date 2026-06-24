import { Event } from '../../domain/entities/event.entity';
import { EventResponseDto } from '../dtos/event-response.dto';

export function toEventResponseDto(event: Event): EventResponseDto {
  const props = event.toPrimitives();
  return {
    applicationName: props.application?.getName()!,
    eventTypeName: props.eventType?.getName()!,
    occurredAt: props.createdAt.toISOString(),
    severityName: props.severity?.getName()!,
    createdAt: props.createdAt.toISOString(),
    applicationId: props.applicationId,
    eventTypeId: props.eventTypeId,
    description: props.description,
    severityId: props.severityId,
    traceId: props.traceId,
    id: props.id.value,
  };
}
