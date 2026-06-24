import { Injectable } from '@nestjs/common';
import { PaginationQueryDto } from 'src/common/dtos/pagination-query.dto';
import { EventResponseDto } from '../dtos/event-response.dto';
import { toEventResponseDto } from '../mappers/event.mapper';
import { IEventRepository } from '../ports/event-repository.port';

@Injectable()
export class ListEventsUseCase {
  constructor(private eventRepository: IEventRepository) {}

  async execute(
    filter: PaginationQueryDto,
  ): Promise<{ items: EventResponseDto[]; total: number }> {
    const result = await this.eventRepository.findAll(filter);
    return {
      items: result.items.map(toEventResponseDto),
      total: result.total,
    };
  }
}
