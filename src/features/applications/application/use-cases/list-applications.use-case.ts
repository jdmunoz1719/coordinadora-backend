import { Injectable } from '@nestjs/common';
import { IApplicationCachePort } from '../ports/application-cache.port';
import { IApplicationRepository } from '../ports/application-repository.port';
import { ApplicationListItemDto } from '../ports/dtos/application-list-item.dto';

@Injectable()
export class ListApplicationsUseCase {
  constructor(
    private readonly applicationRepository: IApplicationRepository,
    private readonly applicationCache: IApplicationCachePort,
  ) {}

  async execute(): Promise<ApplicationListItemDto[]> {
    const cached = await this.applicationCache.get();
    if (cached) return cached;

    const data = await this.applicationRepository.findAll();
    await this.applicationCache.set(data);
    return data;
  }
}
