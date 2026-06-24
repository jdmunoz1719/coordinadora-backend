import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../infrastructure/database/postgres/services/prisma.service';
import { ISeverityLevelRepository } from '../../application/ports/severity-level-repository.port';
import { SeverityLevel } from '../../domain/entities/severity-level.entity';

@Injectable()
export class SeverityLevelRepository implements ISeverityLevelRepository {
  constructor(private prisma: PrismaService) {}

  async findById(id: number): Promise<SeverityLevel | null> {
    const raw = await this.prisma.severityLevel.findUnique({ where: { id } });
    return raw ? this.mapToEntity(raw) : null;
  }

  async findAll(): Promise<SeverityLevel[]> {
    const items = await this.prisma.severityLevel.findMany({
      where: { isActive: true },
    });
    return items.map((raw) => this.mapToEntity(raw));
  }

  private mapToEntity(raw: any): SeverityLevel {
    return new SeverityLevel({
      isAlertable: raw.isAlertable,
      createdAt: raw.createdAt,
      isActive: raw.isActive,
      color: raw.color,
      code: raw.code,
      name: raw.name,
      id: raw.id,
    });
  }
}
