import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../infrastructure/database/postgres/services/prisma.service';
import { IIncidentStatusRepository } from '../../application/ports/incident-status-repository.port';
import { IncidentStatus } from '../../domain/entities/incident-status.entity';

@Injectable()
export class IncidentStatusRepository implements IIncidentStatusRepository {
  constructor(private prisma: PrismaService) {}

  async findById(id: number): Promise<IncidentStatus | null> {
    const raw = await this.prisma.incidentStatus.findUnique({ where: { id } });
    return raw ? this.mapToEntity(raw) : null;
  }

  async findAll(): Promise<IncidentStatus[]> {
    const items = await this.prisma.incidentStatus.findMany({
      where: { isActive: true },
    });
    return items.map((raw) => this.mapToEntity(raw));
  }

  private mapToEntity(raw: any): IncidentStatus {
    return new IncidentStatus({
      id: raw.id,
      name: raw.name,
      code: raw.code,
      isActive: raw.isActive,
      allowTransitionsTo: raw.allowTransitionsTo
    });
  }
}
