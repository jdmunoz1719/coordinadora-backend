import { EventTypeListItemDto } from './dtos/event-type-list-item.dto';

export abstract class IEventTypeCachePort {
  abstract get(): Promise<EventTypeListItemDto[] | null>;
  abstract set(data: EventTypeListItemDto[]): Promise<void>;
}
