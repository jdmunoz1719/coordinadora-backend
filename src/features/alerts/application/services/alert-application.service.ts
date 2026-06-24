import { Injectable } from '@nestjs/common';
import { CreateAlertDto } from '../dtos/create-alert.dto';
import { AlertFilters } from '../ports/alert-repository.port';
import { CreateAlertUseCase } from '../use-cases/create-alert.use-case';
import { ListAlertsUseCase } from '../use-cases/list-alerts.use-case';

@Injectable()
export class AlertApplicationService {
  constructor(
    private createAlertUseCase: CreateAlertUseCase,
    private listAlertsUseCase: ListAlertsUseCase,
  ) {}

  async create(dto: CreateAlertDto) {
    return this.createAlertUseCase.execute(dto);
  }

  async list(
    pagination: { page: number; limit: number },
    filters?: AlertFilters,
  ) {
    return this.listAlertsUseCase.execute(pagination, filters);
  }
}
