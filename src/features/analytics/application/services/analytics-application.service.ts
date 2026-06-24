import { Injectable } from '@nestjs/common';
import { RedisService } from '../../../../infrastructure/database/redis/services/redis.service';
import {
  AnalyticsFilters,
  DashboardMetrics,
  EventsByApplication,
  EventsBySeverity,
  IAnalyticsRepository,
  IncidentTrend,
} from '../ports/analytics-repository.port';

const CACHE_TTL = 30; // 30 seconds

@Injectable()
export class AnalyticsApplicationService {
  constructor(
    private analyticsRepository: IAnalyticsRepository,
    private redisService: RedisService,
  ) {}

  async getMetrics(filters?: AnalyticsFilters): Promise<DashboardMetrics> {
    const key = `analytics:metrics:${this.filterKey(filters)}`;
    const cached = await this.redisService.get<DashboardMetrics>(key);
    if (cached) return cached;

    const data = await this.analyticsRepository.getMetrics(filters);
    await this.redisService.set(key, data, CACHE_TTL);
    return data;
  }

  async getEventsByApplication(filters?: AnalyticsFilters): Promise<EventsByApplication[]> {
    const key = `analytics:events-by-app:${this.filterKey(filters)}`;
    const cached = await this.redisService.get<EventsByApplication[]>(key);
    if (cached) return cached;

    const data = await this.analyticsRepository.getEventsByApplication(filters);
    await this.redisService.set(key, data, CACHE_TTL);
    return data;
  }

  async getEventsBySeverity(filters?: AnalyticsFilters): Promise<EventsBySeverity[]> {
    const key = `analytics:events-by-severity:${this.filterKey(filters)}`;
    const cached = await this.redisService.get<EventsBySeverity[]>(key);
    if (cached) return cached;

    const data = await this.analyticsRepository.getEventsBySeverity(filters);
    await this.redisService.set(key, data, CACHE_TTL);
    return data;
  }

  async getIncidentsTrend(days = 7, filters?: AnalyticsFilters): Promise<IncidentTrend[]> {
    const key = `analytics:incidents-trend:${days}:${this.filterKey(filters)}`;
    const cached = await this.redisService.get<IncidentTrend[]>(key);
    if (cached) return cached;

    const data = await this.analyticsRepository.getIncidentsTrend(days, filters);
    await this.redisService.set(key, data, CACHE_TTL);
    return data;
  }

  private filterKey(filters?: AnalyticsFilters): string {
    if (!filters) return 'all';
    return JSON.stringify(filters);
  }
}
