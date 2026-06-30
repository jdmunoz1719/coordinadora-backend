import { SeverityLevelListItemDto } from './dtos/severity-level-list-item.dto';

export abstract class ISeverityLevelCachePort {
  abstract get(): Promise<SeverityLevelListItemDto[] | null>;
  abstract set(data: SeverityLevelListItemDto[]): Promise<void>;
}
