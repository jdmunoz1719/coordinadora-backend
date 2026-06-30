import { AlertStatusListItemDto } from './dtos/alert-status-list-item.dto';

export abstract class IAlertStatusCachePort {
  abstract get(): Promise<AlertStatusListItemDto[] | null>;
  abstract set(data: AlertStatusListItemDto[]): Promise<void>;
}
