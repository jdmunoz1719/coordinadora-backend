import { Global, Module } from '@nestjs/common';
import { PrismaModule } from '../../core/infrastructure/database/postgres/prisma.module';
import { RedisModule } from '../../core/infrastructure/database/redis/redis.module';
import { IAlertStatusCachePort } from './application/ports/alert-status-cache.port';
import { IAlertStatusRepository } from './application/ports/alert-status-repository.port';
import { ListAlertStatusesUseCase } from './application/use-cases/list-alert-statuses.use-case';
import { AlertStatusCacheAdapter } from './infrastructure/cache/alert-status-cache.adapter';
import { AlertStatusPrismaRepository } from './infrastructure/repositories/alert-status-prisma.repository';
import { AlertStatusesController } from './presentation/alert-statuses.controller';

@Global()
@Module({
  imports: [PrismaModule, RedisModule],
  controllers: [AlertStatusesController],
  providers: [
    ListAlertStatusesUseCase,
    { provide: IAlertStatusRepository, useClass: AlertStatusPrismaRepository },
    { provide: IAlertStatusCachePort, useClass: AlertStatusCacheAdapter },
  ],
  exports: [IAlertStatusRepository],
})
export class AlertStatusesModule {}
