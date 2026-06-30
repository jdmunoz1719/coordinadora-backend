import { Injectable } from '@nestjs/common';
import { ISeverityLevelCachePort } from '../ports/severity-level-cache.port';
import { SeverityLevelListItemDto } from '../ports/dtos/severity-level-list-item.dto';
import { ISeverityLevelRepository } from '../ports/severity-level-repository.port';

@Injectable()
export class ListSeverityLevelsUseCase {
  constructor(
    private readonly repo: ISeverityLevelRepository,
    private readonly severityLevelCache: ISeverityLevelCachePort,
  ) {}

  async execute(): Promise<SeverityLevelListItemDto[]> {
    const cached = await this.severityLevelCache.get();
    if (cached) return cached;

    const items = await this.repo.findAll();
    const data = items.map((s) => ({
      id: s.getId(),
      name: s.getName(),
      code: s.getCode(),
      color: s.getColor(),
      isAlertable: s.isAlertable(),
    }));

    await this.severityLevelCache.set(data);
    return data;
  }
}
