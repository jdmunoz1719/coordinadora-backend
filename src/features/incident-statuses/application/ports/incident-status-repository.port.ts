import { IncidentStatusEntity } from '../../domain/entities/incident-status.entity';
import { IncidentStatusListItemDto } from './dtos/incident-status-list-item.dto';

export abstract class IIncidentStatusRepository {
  abstract findById(id: number): Promise<IncidentStatusEntity | null>;
  abstract findByCode(code: string): Promise<IncidentStatusEntity | null>;
  abstract findAll(): Promise<IncidentStatusListItemDto[]>;
}
