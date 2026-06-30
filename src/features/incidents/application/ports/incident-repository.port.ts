import { PaginationResponseDto } from 'src/core/application/dtos/pagination-response.dto';
import { IncidentEntity } from '../../domain/entities/incident.entity';
import { IncidentId } from '../../domain/value-objects/incident-id.vo';
import { ListIncidentsFilterDto } from '../../presentation/dtos/list-incidents-filter.dto';
import { ListOpenIncidentsFilterDto } from '../../presentation/dtos/list-open-incidents-filter.dto';
import { IncidentForValidationDto } from './dtos/incident-for-validation.dto';
import { IncidentListItemDto } from './dtos/incident-list-item.dto';

/**
 * Port del repositorio de Incidentes.
 */
export abstract class IIncidentRepository {
  abstract create(incident: IncidentEntity, eventIds?: string[]): Promise<void>;

  abstract findAll(
    filter: ListIncidentsFilterDto,
  ): Promise<PaginationResponseDto<IncidentListItemDto>>;

  abstract findAllOpen(
    filter: ListOpenIncidentsFilterDto,
  ): Promise<PaginationResponseDto<IncidentListItemDto>>;

  abstract existsById(id: IncidentId): Promise<boolean>;

  abstract findByIdForValidation(
    id: IncidentId,
  ): Promise<IncidentForValidationDto | null>;

  abstract updateStatus(
    id: IncidentId,
    newStatusId: number,
    reason?: string,
  ): Promise<void>;
}
