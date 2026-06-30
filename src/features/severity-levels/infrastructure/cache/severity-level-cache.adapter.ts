import { Injectable } from '@nestjs/common';
import { ICachePort } from 'src/core/application/ports/cache.port';
import { SeverityLevelListItemDto } from '../../application/ports/dtos/severity-level-list-item.dto';
import { ISeverityLevelCachePort } from '../../application/ports/severity-level-cache.port';

const KEY = 'master:severity-levels';
const TTL = 3600;

@Injectable()
export class SeverityLevelCacheAdapter implements ISeverityLevelCachePort {
  constructor(private readonly cache: ICachePort) {}

  async get(): Promise<SeverityLevelListItemDto[] | null> {
    const cached = await this.cache.get<SeverityLevelListItemDto[]>(KEY);
    return cached ?? null;
  }

  async set(data: SeverityLevelListItemDto[]): Promise<void> {
    await this.cache.set(KEY, data, TTL);
  }
}
