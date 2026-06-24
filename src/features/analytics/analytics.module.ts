import { Module } from '@nestjs/common';
import { PrismaModule } from '../../infrastructure/database/postgres/prisma.module';
import { RedisModule } from '../../infrastructure/database/redis/redis.module';
import { IAnalyticsRepository } from './application/ports/analytics-repository.port';
import { AnalyticsApplicationService } from './application/services/analytics-application.service';
import { AnalyticsRepositoryAdapter } from './infrastructure/persistence/analytics.repository.adapter';
import { AnalyticsController } from './presentation/analytics.controller';
import { DashboardGateway } from './presentation/dashboard.gateway';

@Module({
  imports: [PrismaModule, RedisModule],
  controllers: [AnalyticsController],
  providers: [
    AnalyticsApplicationService,
    DashboardGateway,
    { provide: IAnalyticsRepository, useClass: AnalyticsRepositoryAdapter },
  ],
  exports: [DashboardGateway],
})
export class AnalyticsModule {}
