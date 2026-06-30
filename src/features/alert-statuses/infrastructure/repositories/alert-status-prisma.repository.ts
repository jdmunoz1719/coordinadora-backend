import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/infrastructure/database/postgres/services/prisma.service';
import { IAlertStatusRepository } from '../../application/ports/alert-status-repository.port';
import { AlertStatusListItemDto } from '../../application/ports/dtos/alert-status-list-item.dto';

@Injectable()
export class AlertStatusPrismaRepository implements IAlertStatusRepository {
  constructor(private prisma: PrismaService) {}

  async findAll(): Promise<AlertStatusListItemDto[]> {
    const alertStatuses = await this.prisma.alertStatus.findMany({
      where: { isActive: true },
    });
    return alertStatuses.map(
      (alertStatus) =>
        ({
          name: alertStatus.name,
          code: alertStatus.code,
          id: alertStatus.id,
        }) as AlertStatusListItemDto,
    );
  }
}
