import { Injectable } from '@nestjs/common';
import { PaginationResponseDto } from 'src/core/application/dtos/pagination-response.dto';
import { ListAlertsFilterDto } from '../../presentation/dtos/list-alerts-filter.dto';
import { IAlertRepository } from '../ports/alert-repository.port';
import { AlertListItemDto } from '../ports/dtos/alert-list-item.dto';

@Injectable()
export class ListAlertsUseCase {
  constructor(private alertRepository: IAlertRepository) {}

  async execute(
    filter: ListAlertsFilterDto,
  ): Promise<PaginationResponseDto<AlertListItemDto>> {
    return await this.alertRepository.findAll(filter);
  }
}
