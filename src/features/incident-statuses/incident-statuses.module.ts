import { Global, Module } from '@nestjs/common';
import { PrismaModule } from '../../core/infrastructure/database/postgres/prisma.module';
import { RedisModule } from '../../core/infrastructure/database/redis/redis.module';
import { IIncidentStatusCachePort } from './application/ports/incident-status-cache.port';
import { IIncidentStatusRepository } from './application/ports/incident-status-repository.port';
import { ListIncidentStatusesUseCase } from './application/use-cases/list-incident-statuses.use-case';
import { IncidentStatusCacheAdapter } from './infrastructure/cache/incident-status-cache.adapter';
import { IncidentStatusPrismaRepository } from './infrastructure/repositories/incident-status-prisma.repository';
import { IncidentStatusesController } from './presentation/incident-statuses.controller';

@Global()
@Module({
  imports: [PrismaModule, RedisModule],
  controllers: [IncidentStatusesController],
  providers: [
    ListIncidentStatusesUseCase,
    {
      provide: IIncidentStatusRepository,
      useClass: IncidentStatusPrismaRepository,
    },
    { provide: IIncidentStatusCachePort, useClass: IncidentStatusCacheAdapter },
  ],
  exports: [IIncidentStatusRepository],
})
export class IncidentStatusesModule {}
