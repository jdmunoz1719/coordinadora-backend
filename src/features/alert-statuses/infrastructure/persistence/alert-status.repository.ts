import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../infrastructure/database/postgres/services/prisma.service';
import { IAlertStatusRepository } from '../../application/ports/alert-status-repository.port';
import { AlertStatus } from '../../domain/entities/alert-status.entity';

@Injectable()
export class AlertStatusRepository implements IAlertStatusRepository {
  constructor(private prisma: PrismaService) {}

  async findById(id: number): Promise<AlertStatus | null> {
    const raw = await this.prisma.alertStatus.findUnique({ where: { id } });
    return raw ? this.mapToEntity(raw) : null;
  }

  async findAll(): Promise<AlertStatus[]> {
    const items = await this.prisma.alertStatus.findMany({
      where: { isActive: true },
    });
    return items.map((raw) => this.mapToEntity(raw));
  }

  private mapToEntity(raw: any): AlertStatus {
    return new AlertStatus({
      id: raw.id,
      name: raw.name,
      code: raw.code,
      isActive: raw.isActive,
    });
  }
}
