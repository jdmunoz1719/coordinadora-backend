import { PaginationQueryDto } from 'src/common/dtos/pagination-query.dto';
import { Event } from '../../domain/entities/event.entity';

export interface EventFilters {
  applicationId?: string;
  eventTypeId?: number;
  severityId?: number;
  dateFrom?: Date;
  dateTo?: Date;
}

export abstract class IEventRepository {
  abstract create(event: Event): Promise<void>;
  abstract findByIds(ids: string[]): Promise<Event[]>;
  abstract findAll(
    filter: PaginationQueryDto,
  ): Promise<{ items: Event[]; total: number }>;
}
