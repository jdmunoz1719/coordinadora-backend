import { Module } from '@nestjs/common';
import { PrismaModule } from '../../infrastructure/database/postgres/prisma.module';
import { AlertsModule } from '../alerts/alerts.module';
import { EventsModule } from '../events/events.module';
import { IIncidentRepository } from './application/ports/incident-repository.port';
import { IncidentApplicationService } from './application/services/incident-application.service';
import { CreateIncidentUseCase } from './application/use-cases/create-incident.use-case';
import { ListIncidentsUseCase } from './application/use-cases/list-incidents.use-case';
import { UpdateStatusIncidentUseCase } from './application/use-cases/update-status-incident.use-case';
import { IncidentRepository } from './infrastructure/persistence/incident.repository';
import { IncidentsController } from './presentation/incidents.controller';

@Module({
  imports: [PrismaModule, EventsModule, AlertsModule],
  controllers: [IncidentsController],
  providers: [
    UpdateStatusIncidentUseCase,
    CreateIncidentUseCase,
    ListIncidentsUseCase,

    IncidentApplicationService,

    { provide: IIncidentRepository, useClass: IncidentRepository },
  ],
})
export class IncidentsModule {}
