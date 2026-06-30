import { Injectable, Logger } from '@nestjs/common';
import { TotalEventsBySeverityDto } from '../../ports/dtos/total-events-by-severity.dto';
import { IEventCachePort } from '../../ports/event-cache.port';
import { IEventRepository } from '../../ports/event-repository.port';

@Injectable()
export class ListTotalEventsBySeverityUseCase {
  private readonly logger = new Logger(ListTotalEventsBySeverityUseCase.name);

  constructor(
    private readonly eventRepository: IEventRepository,
    private readonly eventCache: IEventCachePort,
  ) {}

  async execute(): Promise<TotalEventsBySeverityDto[]> {
    const cached = await this.eventCache.getTotalBySeverity();
    if (cached) {
      this.logger.debug('Cache hit: total-by-severity');
      return cached;
    }

    const data = await this.eventRepository.totalEventsBySeverity();
    await this.eventCache.setTotalBySeverity(data);
    return data;
  }
}
