import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/infrastructure/database/postgres/services/prisma.service';
import { MetricsDashboardDto } from '../../application/ports/dtos/metrics-dashboard.dto';
import { IMetricsRepository } from '../../application/ports/metrics-repository.port';

@Injectable()
export class MetricsPrismaRepository implements IMetricsRepository {
  constructor(private prisma: PrismaService) {}

  async dashboard(): Promise<MetricsDashboardDto> {
    const [
      totalEvents,
      totalAlerts,
      totalOpenedIncidents,
      totalResolvedIncidents,
    ] = await Promise.all([
      this.prisma.event.count(),
      this.prisma.alert.count(),
      this.prisma.incident.count({ where: { currentStatusId: 1 } }),
      this.prisma.incident.count({ where: { currentStatusId: 4 } }),
    ]);

    return {
      totalResolvedIncidents,
      totalOpenedIncidents,
      totalAlerts,
      totalEvents,
    };
  }
}
