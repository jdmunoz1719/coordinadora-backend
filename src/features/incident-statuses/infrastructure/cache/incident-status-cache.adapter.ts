import { Injectable } from '@nestjs/common';
import { ICachePort } from 'src/core/application/ports/cache.port';
import { IncidentStatusListItemDto } from '../../application/ports/dtos/incident-status-list-item.dto';
import { IIncidentStatusCachePort } from '../../application/ports/incident-status-cache.port';

const KEY = 'master:incident-statuses';
const TTL = 3600;

@Injectable()
export class IncidentStatusCacheAdapter implements IIncidentStatusCachePort {
  constructor(private readonly cache: ICachePort) {}

  async get(): Promise<IncidentStatusListItemDto[] | null> {
    const cached = await this.cache.get<IncidentStatusListItemDto[]>(KEY);
    return cached ?? null;
  }

  async set(data: IncidentStatusListItemDto[]): Promise<void> {
    await this.cache.set(KEY, data, TTL);
  }
}
