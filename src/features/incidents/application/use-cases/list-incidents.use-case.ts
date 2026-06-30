import { Injectable } from '@nestjs/common';
import { PaginationResponseDto } from 'src/core/application/dtos/pagination-response.dto';
import { IIncidentRepository } from '../../application/ports/incident-repository.port';
import { ListIncidentsFilterDto } from '../../presentation/dtos/list-incidents-filter.dto';
import { IncidentListItemDto } from '../ports/dtos/incident-list-item.dto';

@Injectable()
export class ListIncidentsUseCase {
  constructor(private incidentRepository: IIncidentRepository) {}

  async execute(
    filter: ListIncidentsFilterDto,
  ): Promise<PaginationResponseDto<IncidentListItemDto>> {
    return await this.incidentRepository.findAll(filter);
  }
}
