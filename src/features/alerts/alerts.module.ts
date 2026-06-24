import { BullModule } from '@nestjs/bull';
import { Module } from '@nestjs/common';
import { PrismaModule } from '../../infrastructure/database/postgres/prisma.module';
import { IAlertRepository } from './application/ports/alert-repository.port';
import { AlertApplicationService } from './application/services/alert-application.service';
import { CreateAlertUseCase } from './application/use-cases/create-alert.use-case';
import { ListAlertsUseCase } from './application/use-cases/list-alerts.use-case';
import { AlertRepositoryAdapter } from './infrastructure/persistence/alert.repository.adapter';
import { AlertsProcessor } from './infrastructure/processors/alert.processor';
import { AlertsController } from './presentation/alerts.controller';

@Module({
  imports: [PrismaModule, BullModule.registerQueue({ name: 'alerts' })],
  controllers: [AlertsController],
  providers: [
    CreateAlertUseCase,
    ListAlertsUseCase,
    AlertApplicationService,
    AlertsProcessor,
    { provide: IAlertRepository, useClass: AlertRepositoryAdapter },
  ],
  exports: [IAlertRepository, AlertApplicationService],
})
export class AlertsModule {}
