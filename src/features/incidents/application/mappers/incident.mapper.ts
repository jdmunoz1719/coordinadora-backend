import { Incident } from '../../domain/entities/incident.entity';
import { IncidentResponseDto } from '../dtos/incident-response.dto';

export function toIncidentResponseDto(incident: Incident): IncidentResponseDto {
  const props = incident.toPrimitives();
  return {
    id: props.id.value,
    title: props.title,
    description: props.description,
    applicationId: props.applicationId,
    applicationName: props.application?.getName(),
    severityId: props.severityId,
    severityName: props.severity?.getName(),
    statusName: props.status?.getName(),
    assignedToId: props.assignedToId,
    assignedToName: props.assignedTo?.getName(),
    createdAt: props.createdAt.toISOString(),
  };
}
