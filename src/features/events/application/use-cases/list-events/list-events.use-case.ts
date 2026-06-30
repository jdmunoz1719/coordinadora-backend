import { Injectable } from '@nestjs/common';
import { PaginationResponseDto } from 'src/core/application/dtos/pagination-response.dto';
import { ListEventsFilterDto } from '../../../presentation/dtos/list-events-filter.dto';
import { EventListItemDto } from '../../ports/dtos/event-list-item.dto';
import { IEventRepository } from '../../ports/event-repository.port';

@Injectable()
export class ListEventsUseCase {
  constructor(private eventRepository: IEventRepository) {}

  async execute(
    filter: ListEventsFilterDto,
  ): Promise<PaginationResponseDto<EventListItemDto>> {
    return await this.eventRepository.findAll(filter);
  }
}
