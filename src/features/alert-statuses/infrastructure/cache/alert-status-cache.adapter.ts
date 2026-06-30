import { Injectable } from '@nestjs/common';
import { ICachePort } from 'src/core/application/ports/cache.port';
import { IAlertStatusCachePort } from '../../application/ports/alert-status-cache.port';
import { AlertStatusListItemDto } from '../../application/ports/dtos/alert-status-list-item.dto';

const KEY = 'master:alert-statuses';
const TTL = 3600;

@Injectable()
export class AlertStatusCacheAdapter implements IAlertStatusCachePort {
  constructor(private readonly cache: ICachePort) {}

  async get(): Promise<AlertStatusListItemDto[] | null> {
    const cached = await this.cache.get<AlertStatusListItemDto[]>(KEY);
    return cached ?? null;
  }

  async set(data: AlertStatusListItemDto[]): Promise<void> {
    await this.cache.set(KEY, data, TTL);
  }
}
