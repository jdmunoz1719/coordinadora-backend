import { ApplicationListItemDto } from './dtos/application-list-item.dto';

export abstract class IApplicationCachePort {
  abstract get(): Promise<ApplicationListItemDto[] | null>;
  abstract set(data: ApplicationListItemDto[]): Promise<void>;
}
