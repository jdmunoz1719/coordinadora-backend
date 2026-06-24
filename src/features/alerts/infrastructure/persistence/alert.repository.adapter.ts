import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../../../infrastructure/database/postgres/services/prisma.service';
import { PaginationHelper } from '../../../../common/helpers/pagination.helper';
import {
  AlertFilters,
  AlertPagination,
  IAlertRepository,
} from '../../application/ports/alert-repository.port';
import { Alert } from '../../domain/entities/alert.entity';
import { AlertId } from '../../domain/value-objects/alert-id.vo';

@Injectable()
export class AlertRepositoryAdapter implements IAlertRepository {
  constructor(private prisma: PrismaService) {}

  async create(alert: Alert): Promise<void> {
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
    pagination: AlertPagination,
  ): Promise<{ items: Alert[]; total: number }> {
    const skip = PaginationHelper.calculateSkip(pagination.page, pagination.limit);
    const where = this.buildWhere(pagination.filters);

    const [items, total] = await Promise.all([
      this.prisma.alert.findMany({
        where,
        skip,
        take: pagination.limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.alert.count({ where }),
    ]);
    return { items: items.map((r) => this.toDomain(r)), total };
  }

  private buildWhere(filters?: AlertFilters): Prisma.AlertWhereInput {
    if (!filters) return {};
    const where: Prisma.AlertWhereInput = {};
    if (filters.statusId !== undefined) where.statusId = filters.statusId;
    if (filters.severityId !== undefined) where.severityId = filters.severityId;
    if (filters.severity !== undefined) where.severityId = filters.severity;
    if (filters.applicationId) where.applicationId = filters.applicationId;
    if (filters.eventTypeId !== undefined) {
      where.sourceEvent = { eventTypeId: filters.eventTypeId };
    }
    if (filters.dateFrom || filters.dateTo) {
      where.createdAt = {
        ...(filters.dateFrom && { gte: filters.dateFrom }),
        ...(filters.dateTo && { lte: filters.dateTo }),
      };
    }
    return where;
  }

  private toDomain(raw: any): Alert {
    return new Alert({
      id: new AlertId(raw.id),
      severityId: raw.severityId,
      statusId: raw.statusId,
      applicationId: raw.applicationId,
      sourceEventId: raw.sourceEventId ?? undefined,
      createdAt: raw.createdAt,
    });
  }
}
