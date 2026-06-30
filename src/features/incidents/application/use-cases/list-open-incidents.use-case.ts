import { Injectable } from '@nestjs/common';
import { PaginationResponseDto } from 'src/core/application/dtos/pagination-response.dto';
import { ListOpenIncidentsFilterDto } from '../../presentation/dtos/list-open-incidents-filter.dto';
import { IncidentListItemDto } from '../ports/dtos/incident-list-item.dto';
import { IIncidentRepository } from '../ports/incident-repository.port';

@Injectable()
export class ListOpenIncidentsUseCase {
  constructor(private incidentRepository: IIncidentRepository) {}

  async execute(
    filter: ListOpenIncidentsFilterDto,
  ): Promise<PaginationResponseDto<IncidentListItemDto>> {
    return await this.incidentRepository.findAllOpen(filter);
  }
}
