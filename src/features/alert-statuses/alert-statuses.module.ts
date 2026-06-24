import { Global, Module } from '@nestjs/common';
import { PrismaModule } from '../../infrastructure/database/postgres/prisma.module';
import { IAlertStatusRepository } from './application/ports/alert-status-repository.port';
import { AlertStatusRepository } from './infrastructure/persistence/alert-status.repository';

@Global()
@Module({
  imports: [PrismaModule],
  providers: [
    { provide: IAlertStatusRepository, useClass: AlertStatusRepository },
  ],
  exports: [IAlertStatusRepository],
})
export class AlertStatusesModule {}
