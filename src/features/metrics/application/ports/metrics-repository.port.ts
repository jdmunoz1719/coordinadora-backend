import {
  MetricsDashboardDto
} from './dtos/metrics-dashboard.dto';

export abstract class IMetricsRepository {
  abstract dashboard(): Promise<MetricsDashboardDto>;
}
