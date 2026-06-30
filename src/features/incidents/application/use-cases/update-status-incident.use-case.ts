import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { IIncidentStatusRepository } from 'src/features/incident-statuses/application/ports/incident-status-repository.port';
import { ApplicationException } from 'src/shared/exceptions/application.exception';
import { IncidentId } from '../../domain/value-objects/incident-id.vo';
import { UpdateStatusIncidentDto } from '../../presentation/dtos/update-status-incident.dto';
import { IIncidentRepository } from '../ports/incident-repository.port';

@Injectable()
export class UpdateStatusIncidentUseCase {
  constructor(
    private incidentRepository: IIncidentRepository,
    private incidentStatusRepository: IIncidentStatusRepository,
  ) {}

  async execute(id: string, dto: UpdateStatusIncidentDto): Promise<void> {
    const incidentStatusTarget = await this.incidentStatusRepository.findByCode(
      dto.newStatus,
    );

    if (!incidentStatusTarget)
      throw new ApplicationException(
        'INCIDENT_STATUS_NOT_FOUND',
        `Incident status '${dto.newStatus}' not found`,
      );

    const incident = await this.incidentRepository.findByIdForValidation(
      new IncidentId(id),
    );
    if (!incident) throw new NotFoundException('Incident not found');

    const current = incident.currentStatusCode;
    const target = dto.newStatus.toUpperCase();

    if (!incident.allowTransitionsTo!.includes(target)) {
      throw new BadRequestException(
        `No puedes actualizar de ${current} a ${target}`,
      );
    }

    await this.incidentRepository.updateStatus(
      new IncidentId(id),
      incidentStatusTarget.getId(),
      dto.reason,
    );

    // if(target === )
  }
}
