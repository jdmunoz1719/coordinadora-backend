import { BullModule } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';
import { PrismaModule } from '../../core/infrastructure/database/postgres/prisma.module';
import { IAlertRepository } from './application/ports/alert-repository.port';
import { CreateAlertUseCase } from './application/use-cases/create-alert.use-case';
import { ListAlertsUseCase } from './application/use-cases/list-alerts.use-case';
import { AlertsProcessor } from './infrastructure/processors/alert.processor';
import { AlertPrismaRepository } from './infrastructure/repositories/alert-prisma.repository';
import { AlertsController } from './presentation/alerts.controller';

@Module({
  imports: [PrismaModule, BullModule.registerQueue({ name: 'alerts' })],
  controllers: [AlertsController],
  providers: [
    CreateAlertUseCase,
    ListAlertsUseCase,
    AlertsProcessor,
    { provide: IAlertRepository, useClass: AlertPrismaRepository },
  ],
  exports: [IAlertRepository],
})
export class AlertsModule {}
