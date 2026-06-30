import { Injectable, Logger } from '@nestjs/common';
import { TotalEventsByApplicationDto } from '../../ports/dtos/total-events-by-application.dto';
import { IEventCachePort } from '../../ports/event-cache.port';
import { IEventRepository } from '../../ports/event-repository.port';

@Injectable()
export class ListTotalEventsByApplicationUseCase {
  private readonly logger = new Logger(
    ListTotalEventsByApplicationUseCase.name,
  );

  constructor(
    private readonly eventRepository: IEventRepository,
    private readonly eventCache: IEventCachePort,
  ) {}

  async execute(): Promise<TotalEventsByApplicationDto[]> {
    const cached = await this.eventCache.getTotalByApplication();
    if (cached) {
      this.logger.debug('Cache hit: total-by-application');
      return cached;
    }

    const data = await this.eventRepository.totalEventsByApplication();
    await this.eventCache.setTotalByApplication(data);
    return data;
  }
}
