import { Injectable } from '@nestjs/common';
import { PaginationHelper } from 'src/common/helpers/pagination.helper';
import { PaginationResponseDto } from 'src/core/application/dtos/pagination-response.dto';
import { PrismaService } from 'src/core/infrastructure/database/postgres/services/prisma.service';
import { IAlertRepository } from '../../application/ports/alert-repository.port';
import { AlertListItemDto } from '../../application/ports/dtos/alert-list-item.dto';
import { AlertEntity } from '../../domain/entities/alert.entity';
import { ListAlertsFilterDto } from '../../presentation/dtos/list-alerts-filter.dto';

@Injectable()
export class AlertPrismaRepository implements IAlertRepository {
  constructor(private prisma: PrismaService) {}

  async create(alert: AlertEntity): Promise<void> {
    const props = alert.toPrimitives();
    await this.prisma.alert.create({
      data: {
        id: props.id.value,
        severityId: props.severityId,
        statusId: props.statusId,
        applicationId: props.applicationId,
        sourceEventId: props.sourceEventId,
      },
    });
  }

  async findAll(
    filter: ListAlertsFilterDto,
  ): Promise<PaginationResponseDto<AlertListItemDto>> {
    const skip = PaginationHelper.calculateSkip(
      filter.getPage(),
      filter.getLimit(),
    );

    const where = {
      ...(filter.applicationId && { applicationId: filter.applicationId }),
      ...(filter.severityId && { severityId: filter.severityId }),
      ...(filter.statusId && { statusId: filter.statusId }),
    };

    const [alerts, total] = await Promise.all([
      this.prisma.alert.findMany({
        where,
        skip,
        take: filter.getLimit(),
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.alert.count({ where }),
    ]);
    return new PaginationResponseDto(
      alerts.map(
        (alert) =>
          ({
            applicationId: alert.applicationId,
            severityId: alert.severityId,
            createdAt: alert.createdAt,
            id: alert.id,
          }) as AlertListItemDto,
      ),
      total,
      filter.getPage(),
      filter.getLimit(),
    );
  }
}
