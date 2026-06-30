import { Injectable } from '@nestjs/common';
import { MetricsDashboardDto } from '../ports/dtos/metrics-dashboard.dto';
import { IMetricsCachePort } from '../ports/metrics-cache.port';
import { IMetricsRepository } from '../ports/metrics-repository.port';

@Injectable()
export class MetricsDashboardUseCase {
  constructor(
    private metricsRepository: IMetricsRepository,
    private metricsCache: IMetricsCachePort,
  ) {}

  async execute(): Promise<MetricsDashboardDto> {
    const cached = await this.metricsCache.getDashboard();
    if (cached) return cached;

    const data = await this.metricsRepository.dashboard();
    await this.metricsCache.setDashboard(data);
    return data;
  }
}
