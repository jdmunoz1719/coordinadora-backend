import { PaginationResponseDto } from 'src/core/application/dtos/pagination-response.dto';
import { AlertEntity } from '../../domain/entities/alert.entity';
import { ListAlertsFilterDto } from '../../presentation/dtos/list-alerts-filter.dto';
import { AlertListItemDto } from './dtos/alert-list-item.dto';

export abstract class IAlertRepository {
  abstract create(alert: AlertEntity): Promise<void>;
  abstract findAll(
    filter: ListAlertsFilterDto,
  ): Promise<PaginationResponseDto<AlertListItemDto>>;
}
