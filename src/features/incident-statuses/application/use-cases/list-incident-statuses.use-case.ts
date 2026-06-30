import { Injectable } from '@nestjs/common';
import { IncidentStatusListItemDto } from '../ports/dtos/incident-status-list-item.dto';
import { IIncidentStatusCachePort } from '../ports/incident-status-cache.port';
import { IIncidentStatusRepository } from '../ports/incident-status-repository.port';

@Injectable()
export class ListIncidentStatusesUseCase {
  constructor(
    private readonly repo: IIncidentStatusRepository,
    private readonly incidentStatusCache: IIncidentStatusCachePort,
  ) {}

  async execute(): Promise<IncidentStatusListItemDto[]> {
    const cached = await this.incidentStatusCache.get();
    console.log(cached);
    if (cached) return cached;

    const incidentStatuses = await this.repo.findAll();

    await this.incidentStatusCache.set(incidentStatuses);
    return incidentStatuses;
  }
}
