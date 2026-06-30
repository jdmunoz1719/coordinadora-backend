import { MetricsDashboardDto } from './dtos/metrics-dashboard.dto';

export abstract class IMetricsCachePort {
  abstract getDashboard(): Promise<MetricsDashboardDto | null>;
  abstract setDashboard(data: MetricsDashboardDto): Promise<void>;
  abstract invalidate(): Promise<void>;
}
