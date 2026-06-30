import { Injectable } from '@nestjs/common';
import { IAlertStatusCachePort } from '../ports/alert-status-cache.port';
import { IAlertStatusRepository } from '../ports/alert-status-repository.port';
import { AlertStatusListItemDto } from '../ports/dtos/alert-status-list-item.dto';

@Injectable()
export class ListAlertStatusesUseCase {
  constructor(
    private readonly alertStatusRepository: IAlertStatusRepository,
    private readonly alertStatusCache: IAlertStatusCachePort,
  ) {}

  async execute(): Promise<AlertStatusListItemDto[]> {
    const cached = await this.alertStatusCache.get();
    if (cached) return cached;

    const data = await this.alertStatusRepository.findAll();
    await this.alertStatusCache.set(data);
    return data;
  }
}
