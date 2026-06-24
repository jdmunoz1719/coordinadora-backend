import { Injectable } from '@nestjs/common';
import { PaginationQueryDto } from 'src/common/dtos/pagination-query.dto';
import { CreateEventDto } from '../dtos/create-event.dto';
import { CreateEventUseCase } from '../use-cases/create-event.use-case';
import { ListEventsUseCase } from '../use-cases/list-events.use-case';

@Injectable()
export class EventApplicationService {
  constructor(
    private createEventUseCase: CreateEventUseCase,
    private listEventsUseCase: ListEventsUseCase,
  ) {}

  async create(dto: CreateEventDto) {
    return this.createEventUseCase.execute(dto);
  }

  async list(filter: PaginationQueryDto) {
    return this.listEventsUseCase.execute(filter);
  }
}
