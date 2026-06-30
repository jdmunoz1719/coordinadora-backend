import { PaginationResponseDto } from 'src/core/application/dtos/pagination-response.dto';
import { EventEntity } from '../../domain/entities/event.entity';
import { ListEventsFilterDto } from '../../presentation/dtos/list-events-filter.dto';
import { EventListItemDto } from './dtos/event-list-item.dto';
import { TotalEventsByApplicationDto } from './dtos/total-events-by-application.dto';
import { TotalEventsBySeverityDto } from './dtos/total-events-by-severity.dto';

export abstract class IEventRepository {
  abstract create(event: EventEntity): Promise<void>;
  abstract existsByIds(ids: string[]): Promise<string[]>;
  abstract findAll(
    filter: ListEventsFilterDto,
  ): Promise<PaginationResponseDto<EventListItemDto>>;

  abstract totalEventsByApplication(): Promise<TotalEventsByApplicationDto[]>;

  abstract totalEventsBySeverity(): Promise<TotalEventsBySeverityDto[]>;
}
