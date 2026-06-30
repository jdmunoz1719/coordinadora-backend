import { Injectable } from '@nestjs/common';
import { ICachePort } from 'src/core/application/ports/cache.port';
import { IApplicationCachePort } from '../../application/ports/application-cache.port';
import { ApplicationListItemDto } from '../../application/ports/dtos/application-list-item.dto';

const KEY = 'master:applications';
const TTL = 3600;

@Injectable()
export class ApplicationCacheAdapter implements IApplicationCachePort {
  constructor(private readonly cache: ICachePort) {}

  async get(): Promise<ApplicationListItemDto[] | null> {
    const cached = await this.cache.get<ApplicationListItemDto[]>(KEY);
    return cached ?? null;
  }

  async set(data: ApplicationListItemDto[]): Promise<void> {
    await this.cache.set(KEY, data, TTL);
  }
}
