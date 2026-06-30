import { Injectable } from '@nestjs/common';
import { IEventTypeCachePort } from '../ports/event-type-cache.port';
import { EventTypeListItemDto } from '../ports/dtos/event-type-list-item.dto';
import { IEventTypeRepository } from '../ports/event-type-repository.port';

@Injectable()
export class ListEventTypesUseCase {
  constructor(
    private readonly repo: IEventTypeRepository,
    private readonly eventTypeCache: IEventTypeCachePort,
  ) {}

  async execute(): Promise<EventTypeListItemDto[]> {
    const cached = await this.eventTypeCache.get();
    if (cached) return cached;

    const items = await this.repo.findAll();
    const data = items.map((et) => ({
      id: et.getId(),
      name: et.getName(),
      code: et.getCode(),
    }));

    await this.eventTypeCache.set(data);
    return data;
  }
}
