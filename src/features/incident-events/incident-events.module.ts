import { Module } from '@nestjs/common';
import { PrismaModule } from '../../infrastructure/database/postgres/prisma.module';
import { IIncidentEventRepository } from './application/ports/incident-event-repository.port';
import { IncidentEventRepository } from './infrastructure/persistence/incident-event.repository';

@Module({
  imports: [PrismaModule],
  providers: [{ provide: IIncidentEventRepository, useClass: IncidentEventRepository }],
  exports: [IIncidentEventRepository],
})
export class IncidentEventsModule {}
