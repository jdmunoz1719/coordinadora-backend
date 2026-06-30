import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { Job } from 'bullmq';
import { IMetricsCachePort } from 'src/features/metrics/application/ports/metrics-cache.port';
import { DashboardNotifierService } from 'src/shared/services/dashboard-notifier.service';
import { IEventCachePort } from '../../application/ports/event-cache.port';
import { IEventRepository } from '../../application/ports/event-repository.port';

interface EventStatsJobData {
  eventId: string;
  applicationId: string;
  severityId: number;
}

@Processor('events')
export class EventStatsProcessor extends WorkerHost {
  private readonly logger = new Logger(EventStatsProcessor.name);

  constructor(
    private readonly eventRepository: IEventRepository,
    private readonly eventCache: IEventCachePort,
    private readonly metricsCache: IMetricsCachePort,
    private readonly notifier: DashboardNotifierService,
  ) {
    super();
  }

  async process(job: Job<EventStatsJobData>): Promise<void> {
    switch (job.name) {
      case 'refresh-stats':
        await this.handleRefreshStats(job);
        break;
      default:
        this.logger.warn(`Unknown job name: ${job.name}`);
    }
  }

  private async handleRefreshStats(job: Job<EventStatsJobData>): Promise<void> {
    this.logger.debug(`Processing stats refresh for event ${job.data.eventId}`);

    try {
      const [cachedByApp, cachedBySeverity, cachedMetrics] = await Promise.all([
        this.eventCache.getTotalByApplication(),
        this.eventCache.getTotalBySeverity(),
        this.metricsCache.getDashboard(),
      ]);

      const [byApp, bySeverity] = await Promise.all([
        cachedByApp !== null
          ? this.eventRepository.totalEventsByApplication()
          : Promise.resolve(null),
        cachedBySeverity !== null
          ? this.eventRepository.totalEventsBySeverity()
          : Promise.resolve(null),
      ]);

      const updatedMetrics = cachedMetrics
        ? { ...cachedMetrics, totalEvents: cachedMetrics.totalEvents + 1 }
        : null;

      await Promise.all([
        byApp !== null
          ? this.eventCache.setTotalByApplication(byApp)
          : Promise.resolve(),
        bySeverity !== null
          ? this.eventCache.setTotalBySeverity(bySeverity)
          : Promise.resolve(),
        updatedMetrics !== null
          ? this.metricsCache.setDashboard(updatedMetrics)
          : this.metricsCache.invalidate(),
      ]);

      if (byApp !== null || bySeverity !== null) {
        this.notifier.emit('events:stats:updated', {
          totalByApplication: byApp,
          totalBySeverity: bySeverity,
        });
      }

      if (updatedMetrics) {
        this.notifier.emit('metrics:updated', updatedMetrics);
      }

      this.logger.debug(
        `Stats refresh completed for event ${job.data.eventId}`,
      );
    } catch (error) {
      this.logger.error(
        `Stats refresh failed for event ${job.data.eventId}: ${error.message}`,
        error.stack,
      );
      throw error;
    }
  }
}
