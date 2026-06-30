import { IncidentStatusListItemDto } from './dtos/incident-status-list-item.dto';

export abstract class IIncidentStatusCachePort {
  abstract get(): Promise<IncidentStatusListItemDto[] | null>;
  abstract set(data: IncidentStatusListItemDto[]): Promise<void>;
}
