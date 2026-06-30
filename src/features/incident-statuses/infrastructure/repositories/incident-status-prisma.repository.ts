import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/infrastructure/database/postgres/services/prisma.service';
import { IncidentStatus } from 'src/shared/constants/incident-statuses.constants';
import { IncidentStatusListItemDto } from '../../application/ports/dtos/incident-status-list-item.dto';
import { IIncidentStatusRepository } from '../../application/ports/incident-status-repository.port';
import { IncidentStatusEntity } from '../../domain/entities/incident-status.entity';

@Injectable()
export class IncidentStatusPrismaRepository implements IIncidentStatusRepository {
  constructor(private prisma: PrismaService) {}

  async findById(id: number): Promise<IncidentStatusEntity | null> {
    const raw = await this.prisma.incidentStatus.findUnique({ where: { id } });
    return raw ? this.mapToEntity(raw) : null;
  }

  async findByCode(code: IncidentStatus): Promise<IncidentStatusEntity | null> {
    const raw = await this.prisma.incidentStatus.findUnique({
      where: { code },
    });
    return raw ? this.mapToEntity(raw) : null;
  }

  async findAll(): Promise<IncidentStatusListItemDto[]> {
    const incidentStatuses = await this.prisma.incidentStatus.findMany({
      where: { isActive: true },
    });
    return incidentStatuses.map((incidentStatus) => ({
      code: incidentStatus.code,
      name: incidentStatus.name,
      id: incidentStatus.id,
    }));
  }

  private mapToEntity(raw: any): IncidentStatusEntity {
    return new IncidentStatusEntity({
      id: raw.id,
      name: raw.name,
      code: raw.code,
      isActive: raw.isActive,
      allowTransitionsTo: raw.allowTransitionsTo,
    });
  }
}
