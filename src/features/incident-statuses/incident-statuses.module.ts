import { Global, Module } from '@nestjs/common';
import { PrismaModule } from '../../infrastructure/database/postgres/prisma.module';
import { IIncidentStatusRepository } from './application/ports/incident-status-repository.port';
import { IncidentStatusRepository } from './infrastructure/persistence/incident-status.repository';

@Global()
@Module({
  imports: [PrismaModule],
  providers: [{ provide: IIncidentStatusRepository, useClass: IncidentStatusRepository }],
  exports: [IIncidentStatusRepository],
})
export class IncidentStatusesModule {}
