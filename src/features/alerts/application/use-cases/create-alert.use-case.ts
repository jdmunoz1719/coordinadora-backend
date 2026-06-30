import { Injectable } from '@nestjs/common';

import { IApplicationRepository } from 'src/features/applications/application/ports/application-repository.port';
import { ISeverityLevelRepository } from 'src/features/severity-levels/application/ports/severity-level-repository.port';
import { ApplicationException } from 'src/shared/exceptions/application.exception';
import { IAlertRepository } from '../../application/ports/alert-repository.port';
import { AlertEntity } from '../../domain/entities/alert.entity';
import { CreateAlertDto } from '../../presentation/dtos/create-alert.dto';

@Injectable()
export class CreateAlertUseCase {
  constructor(
    private alertRepository: IAlertRepository,
    private applicationRepository: IApplicationRepository,
    private severityLevelRepository: ISeverityLevelRepository,
  ) {}

  async execute(dto: CreateAlertDto): Promise<string> {
    await this.validateMasterData(dto);

    const alert = AlertEntity.create({
      severityId: dto.severityId,
      statusId: dto.statusId,
      applicationId: dto.applicationId,
      sourceEventId: dto.sourceEventId,
    });

    await this.alertRepository.create(alert);

    return alert.getId().toString();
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
}
