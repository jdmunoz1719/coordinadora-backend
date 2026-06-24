import { InjectQueue } from '@nestjs/bull';
import { Injectable, Logger } from '@nestjs/common';
import { IApplicationRepository } from '../../../../features/applications/application/ports/application-repository.port';
import { IEventTypeRepository } from '../../../../features/event-types/application/ports/event-type-repository.port';
import { ISeverityLevelRepository } from '../../../../features/severity-levels/application/ports/severity-level-repository.port';
import { ApplicationException } from '../../../../shared/exceptions/application.exception';
import { DashboardNotifierService } from '../../../../shared/services/dashboard-notifier.service';
import { IEventRepository } from '../../application/ports/event-repository.port';
import { Event } from '../../domain/entities/event.entity';
import { CreateEventDto } from '../dtos/create-event.dto';

@Injectable()
export class CreateEventUseCase {
  private readonly logger = new Logger(CreateEventUseCase.name);

  constructor(
    private severityLevelRepository: ISeverityLevelRepository,
    private applicationRepository: IApplicationRepository,
    private eventTypeRepository: IEventTypeRepository,
    @InjectQueue('alerts') private alertsQueue: any,
    private notifier: DashboardNotifierService,
    private eventRepository: IEventRepository,
  ) {}

  async execute(dto: CreateEventDto): Promise<string> {
    const severity = await this.validateMasterData(dto);

    const event = Event.create({
      occurredAt: new Date(dto.occurredAt),
      applicationId: dto.applicationId,
      eventTypeId: dto.eventTypeId,
      description: dto.description,
      severityId: dto.severityId,
      traceId: dto.traceId,
    });

    await this.eventRepository.create(event);

    const eventId = event.getId().value;

    if (severity.isAlertable()) {
      this.alertsQueue
        .add('evaluate', {
          eventId,
          severityId: dto.severityId,
          applicationId: dto.applicationId,
        })
        .catch((err: Error) =>
          this.logger.error(
            `Queue add failed for event ${eventId}: ${err.message}`,
          ),
        );

      this.notifier.emit('event:critical', {
        eventId,
        severityId: dto.severityId,
        severityCode: severity.getCode(),
        applicationId: dto.applicationId,
      });
    }

    return eventId;
  }

  private async validateMasterData(dto: CreateEventDto) {
    const [application, eventType, severity] = await Promise.all([
      this.applicationRepository.existsById(dto.applicationId),
      this.eventTypeRepository.existsById(dto.eventTypeId),
      this.severityLevelRepository.findById(dto.severityId),
    ]);

    if (!application)
      throw new ApplicationException(
        'APPLICATION_NOT_FOUND',
        `Application '${dto.applicationId}' not found or inactive`,
      );
    if (!eventType)
      throw new ApplicationException(
        'EVENT_TYPE_NOT_FOUND',
        `EventType '${dto.eventTypeId}' not found or inactive`,
      );
    if (!severity)
      throw new ApplicationException(
        'SEVERITY_NOT_FOUND',
        `SeverityLevel '${dto.severityId}' not found or inactive`,
      );

    return severity;
  }
}
