import { AlertStatusListItemDto } from './dtos/alert-status-list-item.dto';

export abstract class IAlertStatusRepository {
  abstract findAll(): Promise<AlertStatusListItemDto[]>;
}
