import { Injectable } from '@nestjs/common';
import { IApplicationRepository } from 'src/features/applications/application/ports/application-repository.port';
import { IEventRepository } from 'src/features/events/application/ports/event-repository.port';
import { IIncidentStatusRepository } from 'src/features/incident-statuses/application/ports/incident-status-repository.port';
import { IncidentStatusEntity } from 'src/features/incident-statuses/domain/entities/incident-status.entity';
import { IUserRepository } from 'src/features/users/application/ports/user-repository.port';
import { INCIDENT_STATUSES } from 'src/shared/constants/incident-statuses.constants';
import { ApplicationException } from 'src/shared/exceptions/application.exception';
import { DashboardNotifierService } from 'src/shared/services/dashboard-notifier.service';
import { IncidentEntity } from '../../domain/entities/incident.entity';
import { CreateIncidentDto } from '../../presentation/dtos/create-incident.dto';
import { IIncidentRepository } from '../ports/incident-repository.port';

@Injectable()
export class CreateIncidentUseCase {
  constructor(
    private incidentStatusRepository: IIncidentStatusRepository,
    private applicationRepository: IApplicationRepository,
    private incidentRepository: IIncidentRepository,
    private userRepository: IUserRepository,
    private eventRepository: IEventRepository,
    private notifier: DashboardNotifierService,
  ) {}

  async execute(dto: CreateIncidentDto): Promise<string> {
    const incidentStatus = await this.validateMasterData(dto);

    const incident = IncidentEntity.create({
      currentStatusId: incidentStatus.getId(),
      applicationId: dto.applicationId,
      assignedToId: dto.assignedToId,
      description: dto.description,
      severityId: dto.severityId,
      title: dto.title,
    });

    await this.incidentRepository.create(incident, dto.sourceEventIds);

    return incident.getId().value;
  }

  private async validateMasterData(
    dto: CreateIncidentDto,
  ): Promise<IncidentStatusEntity> {
    const [application, assignee, incidentStatus] = await Promise.all([
      this.applicationRepository.existsById(dto.applicationId),
      dto.assignedToId
        ? this.userRepository.existsById(dto.assignedToId)
        : Promise.resolve(null),
      this.incidentStatusRepository.findByCode(INCIDENT_STATUSES.OPEN),
    ]);

    if (!application)
      throw new ApplicationException(
        'APPLICATION_NOT_FOUND',
        `Application '${dto.applicationId}' not found or inactive`,
      );
    if (dto.assignedToId && !assignee)
      throw new ApplicationException(
        'ASSIGNEE_NOT_FOUND',
        `Assignee '${dto.assignedToId}' not found or inactive`,
      );

    if (!incidentStatus)
      throw new ApplicationException(
        'INCIDENT_STATUS_NOT_FOUND',
        `Incident status '${INCIDENT_STATUSES.OPEN}' not found`,
      );

    if (dto.sourceEventIds && dto.sourceEventIds.length > 0) {
      const foundEvents = await this.eventRepository.existsByIds(
        dto.sourceEventIds,
      );
      const missingEventIds = dto.sourceEventIds.filter(
        (id) => !foundEvents.includes(id),
      );

      if (missingEventIds.length > 0) {
        throw new ApplicationException(
          'EVENTS_NOT_FOUND',
          `Events not found: ${missingEventIds.join(', ')}`,
        );
      }
    }

    return incidentStatus;
  }
}
