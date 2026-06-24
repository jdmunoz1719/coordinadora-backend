export class IncidentResponseDto {
  id: string;
  title: string;
  description: string;
  applicationId: string;
  applicationName?: string;
  severityId: number;
  severityName?: string;
  statusName?: string;
  assignedToId?: string;
  assignedToName?: string;
  createdAt: string;
}
