export interface DashboardMetrics {
  openIncidents: number;
  resolvedIncidents: number;
  eventsLast24h: number;
  pendingAlerts: number;
}

export interface EventsByApplication {
  applicationId: string;
  applicationName: string;
  count: number;
}

export interface EventsBySeverity {
  severityId: number;
  severityName: string;
  severityCode: string;
  count: number;
}

export interface IncidentTrend {
  date: string;
  count: number;
}

export interface AnalyticsFilters {
  applicationId?: string;
  severityId?: number;
  statusCode?: string;
  dateFrom?: Date;
  dateTo?: Date;
}

export abstract class IAnalyticsRepository {
  abstract getMetrics(filters?: AnalyticsFilters): Promise<DashboardMetrics>;
  abstract getEventsByApplication(filters?: AnalyticsFilters): Promise<EventsByApplication[]>;
  abstract getEventsBySeverity(filters?: AnalyticsFilters): Promise<EventsBySeverity[]>;
  abstract getIncidentsTrend(days?: number, filters?: AnalyticsFilters): Promise<IncidentTrend[]>;
}
