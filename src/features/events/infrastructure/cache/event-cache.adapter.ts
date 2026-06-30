import { Injectable } from '@nestjs/common';
import { ICachePort } from 'src/core/application/ports/cache.port';
import { TotalEventsByApplicationDto } from '../../application/ports/dtos/total-events-by-application.dto';
import { TotalEventsBySeverityDto } from '../../application/ports/dtos/total-events-by-severity.dto';
import { IEventCachePort } from '../../application/ports/event-cache.port';

const CACHE_KEYS = {
  totalByApplication: 'events:total-by-application',
  totalBySeverity: 'events:total-by-severity',
} as const;

@Injectable()
export class EventCacheAdapter implements IEventCachePort {
  constructor(private readonly cache: ICachePort) {}

  async getTotalByApplication(): Promise<TotalEventsByApplicationDto[] | null> {
    const cached = await this.cache.get<TotalEventsByApplicationDto[]>(CACHE_KEYS.totalByApplication);
    return cached ?? null;
  }

  async setTotalByApplication(data: TotalEventsByApplicationDto[]): Promise<void> {
    await this.cache.set(CACHE_KEYS.totalByApplication, data);
  }

  async getTotalBySeverity(): Promise<TotalEventsBySeverityDto[] | null> {
    const cached = await this.cache.get<TotalEventsBySeverityDto[]>(CACHE_KEYS.totalBySeverity);
    return cached ?? null;
  }

  async setTotalBySeverity(data: TotalEventsBySeverityDto[]): Promise<void> {
    await this.cache.set(CACHE_KEYS.totalBySeverity, data);
  }
}
