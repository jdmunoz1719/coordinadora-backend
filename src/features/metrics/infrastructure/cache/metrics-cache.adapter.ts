import { Injectable } from '@nestjs/common';
import { ICachePort } from 'src/core/application/ports/cache.port';
import { MetricsDashboardDto } from '../../application/ports/dtos/metrics-dashboard.dto';
import { IMetricsCachePort } from '../../application/ports/metrics-cache.port';

const CACHE_KEY = 'metrics:dashboard';
const TTL = 300;

@Injectable()
export class MetricsCacheAdapter implements IMetricsCachePort {
  constructor(private readonly cache: ICachePort) {}

  async getDashboard(): Promise<MetricsDashboardDto | null> {
    const cached = await this.cache.get<MetricsDashboardDto>(CACHE_KEY);
    return cached ?? null;
  }

  async setDashboard(data: MetricsDashboardDto): Promise<void> {
    await this.cache.set(CACHE_KEY, data, TTL);
  }

  async invalidate(): Promise<void> {
    await this.cache.delete(CACHE_KEY);
  }
}
