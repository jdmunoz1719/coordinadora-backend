import { IncidentStatus } from '../../domain/entities/incident-status.entity';

export abstract class IIncidentStatusRepository {
  abstract findById(id: number): Promise<IncidentStatus | null>;
  abstract findAll(): Promise<IncidentStatus[]>;
}
