import { Global, Module } from '@nestjs/common';
import { PrismaModule } from '../../core/infrastructure/database/postgres/prisma.module';
import { RedisModule } from '../../core/infrastructure/database/redis/redis.module';
import { IMetricsCachePort } from './application/ports/metrics-cache.port';
import { IMetricsRepository } from './application/ports/metrics-repository.port';
import { MetricsDashboardUseCase } from './application/use-cases/metrics-dashboard.use-case';
import { MetricsCacheAdapter } from './infrastructure/cache/metrics-cache.adapter';
import { MetricsPrismaRepository } from './infrastructure/repositories/metrics-prisma.repository';
import { MetricsController } from './presentation/metrics.controller';

@Global()
@Module({
  imports: [PrismaModule, RedisModule],
  controllers: [MetricsController],
  providers: [
    MetricsDashboardUseCase,
    { provide: IMetricsRepository, useClass: MetricsPrismaRepository },
    { provide: IMetricsCachePort, useClass: MetricsCacheAdapter },
  ],
  exports: [IMetricsRepository, IMetricsCachePort],
})
export class MetricsModule {}
