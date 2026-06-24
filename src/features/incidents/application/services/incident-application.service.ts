import { Injectable } from '@nestjs/common';
import { PaginationQueryDto } from 'src/common/dtos/pagination-query.dto';
import { CreateIncidentDto } from '../dtos/create-incident.dto';
import { UpdateStatusIncidentDto } from '../dtos/update-status-incident.dto';
import { CreateIncidentUseCase } from '../use-cases/create-incident.use-case';
import { ListIncidentsUseCase } from '../use-cases/list-incidents.use-case';
import { UpdateStatusIncidentUseCase } from '../use-cases/update-status-incident.use-case';

@Injectable()
export class IncidentApplicationService {
  constructor(
    private createIncidentUseCase: CreateIncidentUseCase,
    private listIncidentsUseCase: ListIncidentsUseCase,
    private updateStatusIncidentUseCase: UpdateStatusIncidentUseCase,
  ) {}

  async create(dto: CreateIncidentDto) {
    return this.createIncidentUseCase.execute(dto);
  }

  async list(filter: PaginationQueryDto) {
    return this.listIncidentsUseCase.execute(filter);
  }

  async updateStatus(id: string, dto: UpdateStatusIncidentDto) {
    return this.updateStatusIncidentUseCase.execute(id, dto);
  }
}
