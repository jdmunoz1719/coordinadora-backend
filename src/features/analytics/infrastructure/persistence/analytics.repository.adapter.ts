import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../infrastructure/database/postgres/services/prisma.service';
import {
  AnalyticsFilters,
  DashboardMetrics,
  EventsByApplication,
  EventsBySeverity,
  IAnalyticsRepository,
  IncidentTrend,
} from '../../application/ports/analytics-repository.port';

interface LatestStatusRow {
  incident_id: string;
  new_status_id: number;
}

@Injectable()
export class AnalyticsRepositoryAdapter implements IAnalyticsRepository {
  constructor(private prisma: PrismaService) {}

  async getMetrics(filters?: AnalyticsFilters): Promise<DashboardMetrics> {
    const now = new Date();
    const last24h = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    // Get current status per incident using DISTINCT ON (latest by changed_at)
    const latestStatuses = await this.prisma.$queryRaw<LatestStatusRow[]>`
      SELECT DISTINCT ON (incident_id) incident_id, new_status_id
      FROM incident_status_history
      ORDER BY incident_id, changed_at DESC
    `;

    const [statuses, eventsLast24h, pendingAlerts] = await Promise.all([
      this.prisma.incidentStatus.findMany({ select: { id: true, code: true } }),
      this.prisma.event.count({
        where: {
          createdAt: { gte: last24h },
          ...(filters?.applicationId && { applicationId: filters.applicationId }),
          ...(filters?.severityId && { severityId: filters.severityId }),
        },
      }),
      this.prisma.alert.count({
        where: {
          status: { code: { in: ['PENDING', 'OPEN'] } },
          ...(filters?.applicationId && { applicationId: filters.applicationId }),
        },
      }),
    ]);

    const statusCodeMap = new Map(statuses.map((s) => [s.id, s.code]));

    let openIncidents = 0;
    let resolvedIncidents = 0;
    for (const row of latestStatuses) {
      const code = statusCodeMap.get(row.new_status_id);
      if (code === 'OPEN') openIncidents++;
      else if (code === 'RESOLVED') resolvedIncidents++;
    }

    return { openIncidents, resolvedIncidents, eventsLast24h, pendingAlerts };
  }

  async getEventsByApplication(filters?: AnalyticsFilters): Promise<EventsByApplication[]> {
    const where = this.buildEventWhere(filters);

    const rows = await this.prisma.event.groupBy({
      by: ['applicationId'],
      where,
      _count: { id: true },
      orderBy: { _count: { id: 'desc' } },
    });

    const appIds = rows.map((r) => r.applicationId);
    const apps = await this.prisma.application.findMany({
      where: { id: { in: appIds } },
      select: { id: true, name: true },
    });
    const appMap = new Map(apps.map((a) => [a.id, a.name]));

    return rows.map((r) => ({
      applicationId: r.applicationId,
      applicationName: appMap.get(r.applicationId) ?? r.applicationId,
      count: r._count.id,
    }));
  }

  async getEventsBySeverity(filters?: AnalyticsFilters): Promise<EventsBySeverity[]> {
    const where = this.buildEventWhere(filters);

    const rows = await this.prisma.event.groupBy({
      by: ['severityId'],
      where,
      _count: { id: true },
      orderBy: { _count: { id: 'desc' } },
    });

    const sevIds = rows.map((r) => r.severityId);
    const severities = await this.prisma.severityLevel.findMany({
      where: { id: { in: sevIds } },
      select: { id: true, name: true, code: true },
    });
    const sevMap = new Map(severities.map((s) => [s.id, s]));

    return rows.map((r) => {
      const sev = sevMap.get(r.severityId);
      return {
        severityId: r.severityId,
        severityName: sev?.name ?? String(r.severityId),
        severityCode: sev?.code ?? String(r.severityId),
        count: r._count.id,
      };
    });
  }

  async getIncidentsTrend(days = 7, filters?: AnalyticsFilters): Promise<IncidentTrend[]> {
    const from = new Date();
    from.setDate(from.getDate() - days);

    const incidents = await this.prisma.incident.findMany({
      where: {
        createdAt: { gte: from },
        ...(filters?.applicationId && { applicationId: filters.applicationId }),
        ...(filters?.severityId && { severityId: filters.severityId }),
      },
      select: { createdAt: true },
    });

    const countByDate = new Map<string, number>();
    for (const inc of incidents) {
      const dateKey = inc.createdAt.toISOString().slice(0, 10);
      countByDate.set(dateKey, (countByDate.get(dateKey) ?? 0) + 1);
    }

    const result: IncidentTrend[] = [];
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      result.push({ date: key, count: countByDate.get(key) ?? 0 });
    }
    return result;
  }

  private buildEventWhere(filters?: AnalyticsFilters) {
    const where: any = {};
    if (filters?.applicationId) where.applicationId = filters.applicationId;
    if (filters?.severityId) where.severityId = filters.severityId;
    if (filters?.dateFrom || filters?.dateTo) {
      where.createdAt = {
        ...(filters.dateFrom && { gte: filters.dateFrom }),
        ...(filters.dateTo && { lte: filters.dateTo }),
      };
    }
    return where;
  }
}
