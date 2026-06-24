import { Injectable } from '@nestjs/common';
import { PaginationQueryDto } from 'src/common/dtos/pagination-query.dto';
import { IIncidentRepository, IncidentPagination } from '../../application/ports/incident-repository.port';
import { IncidentResponseDto } from '../dtos/incident-response.dto';
import { toIncidentResponseDto } from '../mappers/incident.mapper';

@Injectable()
export class ListIncidentsUseCase {
  constructor(private incidentRepository: IIncidentRepository) {}

  async execute(
    filter: PaginationQueryDto,
  ): Promise<{ items: IncidentResponseDto[]; total: number }> {
    const pagination: IncidentPagination = {
      page: filter.page || 1,
      limit: filter.limit || 10,
    };
    const result = await this.incidentRepository.findAll(pagination);
    return {
      items: result.items.map(toIncidentResponseDto),
      total: result.total,
    };
  }
}
