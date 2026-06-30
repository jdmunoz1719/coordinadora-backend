import { Injectable } from '@nestjs/common';
import { ICachePort } from 'src/core/application/ports/cache.port';
import { EventTypeListItemDto } from '../../application/ports/dtos/event-type-list-item.dto';
import { IEventTypeCachePort } from '../../application/ports/event-type-cache.port';

const KEY = 'master:event-types';
const TTL = 3600;

@Injectable()
export class EventTypeCacheAdapter implements IEventTypeCachePort {
  constructor(private readonly cache: ICachePort) {}

  async get(): Promise<EventTypeListItemDto[] | null> {
    const cached = await this.cache.get<EventTypeListItemDto[]>(KEY);
    return cached ?? null;
  }

  async set(data: EventTypeListItemDto[]): Promise<void> {
    await this.cache.set(KEY, data, TTL);
  }
}
