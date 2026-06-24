import { Incident } from '../../domain/entities/incident.entity';
import { IncidentId } from '../../domain/value-objects/incident-id.vo';

export interface IncidentFilters {
  applicationId?: string;
  statusId?: number;
  severity?: number;
}

export interface IncidentPagination {
  page: number;
  limit: number;
  filters?: IncidentFilters;
}

/**
 * Port del repositorio de Incidentes.
 * Clase abstracta = token DI (sin string token, type-safe).
 */
export abstract class IIncidentRepository {
  abstract create(incident: Incident, eventIds?: string[]): Promise<void>;

  abstract findAll(
    filter: IncidentPagination,
  ): Promise<{ items: Incident[]; total: number }>;

  abstract existsById(id: IncidentId): Promise<boolean>;

  abstract findByIdForValidation(id: IncidentId): Promise<Incident | null>;

  abstract updateStatus(
    id: IncidentId,
    newStatusCode: string,
    reason?: string,
  ): Promise<boolean>;
}
