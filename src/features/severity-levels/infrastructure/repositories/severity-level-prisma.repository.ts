import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/infrastructure/database/postgres/services/prisma.service';
import { ISeverityLevelRepository } from '../../application/ports/severity-level-repository.port';
import { SeverityLevelEntity } from '../../domain/entities/severity-level.entity';

@Injectable()
export class SeverityLevelPrismaRepository implements ISeverityLevelRepository {
  constructor(private prisma: PrismaService) {}

  async findById(id: number): Promise<SeverityLevelEntity | null> {
    const raw = await this.prisma.severityLevel.findUnique({ where: { id } });
    return raw ? this.mapToEntity(raw) : null;
  }

  async findAll(): Promise<SeverityLevelEntity[]> {
    const items = await this.prisma.severityLevel.findMany({
      where: { isActive: true },
    });
    return items.map((raw) => this.mapToEntity(raw));
  }

  private mapToEntity(raw: any): SeverityLevelEntity {
    return new SeverityLevelEntity({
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
