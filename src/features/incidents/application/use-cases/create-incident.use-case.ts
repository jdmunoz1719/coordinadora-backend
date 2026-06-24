import { Injectable } from '@nestjs/common';
import { IEventRepository } from 'src/features/events/application/ports/event-repository.port';
import { IApplicationRepository } from '../../../../features/applications/application/ports/application-repository.port';
import { IUserRepository } from '../../../../features/users/application/ports/user-repository.port';
import { ApplicationException } from '../../../../shared/exceptions/application.exception';
import { DashboardNotifierService } from '../../../../shared/services/dashboard-notifier.service';
import { IIncidentRepository } from '../../application/ports/incident-repository.port';
import { Incident } from '../../domain/entities/incident.entity';
import { CreateIncidentDto } from '../dtos/create-incident.dto';
import { toIncidentResponseDto } from '../mappers/incident.mapper';

@Injectable()
export class CreateIncidentUseCase {
  constructor(
    private incidentRepository: IIncidentRepository,
    private applicationRepository: IApplicationRepository,
    private userRepository: IUserRepository,
    private eventRepository: IEventRepository,
    private notifier: DashboardNotifierService,
  ) {}

  async execute(dto: CreateIncidentDto): Promise<string> {
    await this.validateMasterData(dto);

    const incident = Incident.create({
      title: dto.title,
      description: dto.description,
      applicationId: dto.applicationId,
      severityId: dto.severityId,
      assignedToId: dto.assignedToId,
    });

    await this.incidentRepository.create(incident, dto.sourceEventIds);

    const response = toIncidentResponseDto(incident);
    this.notifier.emit('incident:created', response);
    return response.id;
  }

  private async validateMasterData(dto: CreateIncidentDto): Promise<void> {
    const [application, assignee] = await Promise.all([
      this.applicationRepository.findById(dto.applicationId),
      dto.assignedToId
        ? this.userRepository.findById(dto.assignedToId)
        : Promise.resolve(null),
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

    if (dto.sourceEventIds && dto.sourceEventIds.length > 0) {
      const foundEvents = await this.eventRepository.findByIds(
        dto.sourceEventIds,
      );
      const foundEventIds = new Set(foundEvents.map((e) => e.getId().value));
      const missingEventIds = dto.sourceEventIds.filter(
        (id) => !foundEventIds.has(id),
      );

      if (missingEventIds.length > 0) {
        throw new ApplicationException(
          'EVENTS_NOT_FOUND',
          `Events not found: ${missingEventIds.join(', ')}`,
        );
      }
    }
  }
}
