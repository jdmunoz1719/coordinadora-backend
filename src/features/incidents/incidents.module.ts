import { Module } from '@nestjs/common';
import { PrismaModule } from '../../core/infrastructure/database/postgres/prisma.module';
import { AlertsModule } from '../alerts/alerts.module';
import { EventsModule } from '../events/events.module';
import { IIncidentRepository } from './application/ports/incident-repository.port';
import { CreateIncidentUseCase } from './application/use-cases/create-incident.use-case';
import { ListIncidentsUseCase } from './application/use-cases/list-incidents.use-case';
import { ListOpenIncidentsUseCase } from './application/use-cases/list-open-incidents.use-case';
import { UpdateStatusIncidentUseCase } from './application/use-cases/update-status-incident.use-case';
import { IncidentPrismaRepository } from './infrastructure/repositories/incident-prisma.repository';
import { IncidentsController } from './presentation/incidents.controller';

@Module({
  imports: [PrismaModule, EventsModule, AlertsModule],
  controllers: [IncidentsController],
  providers: [
    UpdateStatusIncidentUseCase,
    CreateIncidentUseCase,
    ListIncidentsUseCase,
    ListOpenIncidentsUseCase,

    { provide: IIncidentRepository, useClass: IncidentPrismaRepository },
  ],
})
export class IncidentsModule {}
