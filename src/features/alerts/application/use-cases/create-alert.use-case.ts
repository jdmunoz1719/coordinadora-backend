import { Injectable } from '@nestjs/common';
import { ApplicationException } from '../../../../shared/exceptions/application.exception';
import { IApplicationRepository } from '../../../../features/applications/application/ports/application-repository.port';
import { ISeverityLevelRepository } from '../../../../features/severity-levels/application/ports/severity-level-repository.port';
import { IAlertRepository } from '../../application/ports/alert-repository.port';
import { Alert } from '../../domain/entities/alert.entity';
import { CreateAlertDto } from '../dtos/create-alert.dto';
import { AlertResponseDto } from '../dtos/alert-response.dto';

@Injectable()
export class CreateAlertUseCase {
  constructor(
    private alertRepository: IAlertRepository,
    private applicationRepository: IApplicationRepository,
    private severityLevelRepository: ISeverityLevelRepository,
  ) {}

  async execute(dto: CreateAlertDto): Promise<AlertResponseDto> {
    await this.validateMasterData(dto);

    const alert = Alert.create({
      severityId: dto.severityId,
      statusId: dto.statusId,
      applicationId: dto.applicationId,
      sourceEventId: dto.sourceEventId,
    });

    await this.alertRepository.create(alert);
    return this.toResponse(alert);
  }

  private async validateMasterData(dto: CreateAlertDto): Promise<void> {
    const [app, severity] = await Promise.all([
      this.applicationRepository.findById(dto.applicationId),
      this.severityLevelRepository.findById(dto.severityId),
    ]);

    if (!app)
      throw new ApplicationException(
        'APPLICATION_NOT_FOUND',
        `Application '${dto.applicationId}' not found or inactive`,
      );
    if (!severity)
      throw new ApplicationException(
        'SEVERITY_NOT_FOUND',
        `SeverityLevel '${dto.severityId}' not found or inactive`,
      );
  }

  private toResponse(alert: Alert): AlertResponseDto {
    const props = alert.toPrimitives();
    return {
      id: props.id.value,
      severityId: props.severityId,
      statusId: props.statusId,
      applicationId: props.applicationId,
      sourceEventId: props.sourceEventId,
      createdAt: props.createdAt.toISOString(),
    };
  }
}
