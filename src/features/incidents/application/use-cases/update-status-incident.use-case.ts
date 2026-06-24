import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { IIncidentStatusRepository } from 'src/features/incident-statuses/application/ports/incident-status-repository.port';
import { DashboardNotifierService } from '../../../../shared/services/dashboard-notifier.service';
import { IncidentId } from '../../domain/value-objects/incident-id.vo';
import { UpdateStatusIncidentDto } from '../dtos/update-status-incident.dto';
import { IIncidentRepository } from '../ports/incident-repository.port';

// ponytail: status flow hardcoded; move to IncidentStatus.allowTransitionsTo (DB) if it needs to change without deploy
const ALLOWED_TRANSITIONS: Record<string, string[]> = {
  OPEN: ['IN_PROGRESS', 'ON_HOLD'],
  IN_PROGRESS: ['ON_HOLD', 'RESOLVED'],
  ON_HOLD: ['IN_PROGRESS'],
  RESOLVED: ['CLOSED'],
  CLOSED: [],
};

@Injectable()
export class UpdateStatusIncidentUseCase {
  constructor(
    private incidentRepository: IIncidentRepository,
    private incidentStatusRepository: IIncidentStatusRepository,
    private notifier: DashboardNotifierService,
  ) {}

  async execute(id: string, dto: UpdateStatusIncidentDto): Promise<boolean> {
    const incident = await this.incidentRepository.findByIdForValidation(
      new IncidentId(id),
    );
    if (!incident) throw new NotFoundException('Incident not found');

    const current = incident.getStatus()?.getCode();
    const target = dto.newStatus.toUpperCase();
    const incidentStatus = await this.incidentStatusRepository.findById(
      incident.getStatus()?.getId() || 5,
    );

    const ALLOWED_TRANSITIONS = incidentStatus?.getAllowTransitionsTo();

    if (!ALLOWED_TRANSITIONS![current!]?.includes(target)) {
      throw new BadRequestException(
        `Cannot transition from ${current} to ${target}`,
      );
    }

    await this.incidentRepository.updateStatus(
      new IncidentId(id),
      target,
      dto.reason,
    );

    return true;
  }
}
