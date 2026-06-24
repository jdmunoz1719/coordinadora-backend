import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { Application } from 'src/features/applications/domain/entities/application.entity';
import { ApplicationId } from 'src/features/applications/domain/value-objects/application-id.vo';
import { IncidentStatus } from 'src/features/incident-statuses/domain/entities/incident-status.entity';
import { SeverityLevel } from 'src/features/severity-levels/domain/entities/severity-level.entity';
import { User } from 'src/features/users/domain/entities/user.entity';
import { INCIDENT_STATUSES } from 'src/shared/constants/incident-statuses.constants';
import { PaginationHelper } from '../../../../common/helpers/pagination.helper';
import { PrismaService } from '../../../../infrastructure/database/postgres/services/prisma.service';
import {
  IIncidentRepository,
  IncidentFilters,
} from '../../application/ports/incident-repository.port';
import { Incident } from '../../domain/entities/incident.entity';
import { IncidentId } from '../../domain/value-objects/incident-id.vo';

const INCIDENT_INCLUDE = {
  application: true,
  assignedTo: true,
  severity: true,
  statusHistory: {
    orderBy: { changedAt: 'desc' as const },
    take: 1,
    include: { newStatus: true },
  },
};

@Injectable()
export class IncidentRepository implements IIncidentRepository {
  constructor(private prisma: PrismaService) {}

  async create(incident: Incident, eventIds?: string[]): Promise<void> {
    const props = incident.toPrimitives();
    await this.prisma.$transaction(async (tx) => {
      await tx.incident.create({
        data: {
          id: props.id.value,
          title: props.title,
          description: props.description,
          applicationId: props.applicationId,
          severityId: props.severityId,
          assignedToId: props.assignedToId,
          createdAt: props.createdAt,
        },
      });

      if (eventIds && eventIds.length > 0) {
        await tx.incidentEvent.createMany({
          data: eventIds.map((eventId) => ({
            incidentId: props.id.value,
            eventId,
          })),
        });
      }

      // Estado inicial OPEN registrado en el historial (no hay statusId en incidents)
      const openStatus = await tx.incidentStatus.findUnique({
        where: { code: INCIDENT_STATUSES.OPEN },
      });
      if (openStatus) {
        await tx.incidentStatusHistory.create({
          data: {
            incidentId: props.id.value,
            newStatusId: openStatus.id,
          },
        });
      }
    });
  }

  async existsById(id: IncidentId): Promise<boolean> {
    const raw = await this.prisma.incident.findUnique({
      where: { id: id.value },
    });
    return !!raw;
  }

  async findAll(pagination: {
    page: number;
    limit: number;
    filters?: IncidentFilters;
  }): Promise<{ items: Incident[]; total: number }> {
    const skip = PaginationHelper.calculateSkip(
      pagination.page,
      pagination.limit,
    );
    const where = this.buildWhere(pagination.filters);

    const [items, total] = await this.prisma.$transaction([
      this.prisma.incident.findMany({
        where,
        skip,
        take: pagination.limit,
        orderBy: { createdAt: 'desc' },
        include: INCIDENT_INCLUDE,
      }),
      this.prisma.incident.count({ where }),
    ]);

    return {
      items: items.map((raw) => this.toDomain(raw)),
      total,
    };
  }

  async findByIdForValidation(id: IncidentId): Promise<Incident | null> {
    const raw = await this.prisma.incident.findUnique({
      where: { id: id.value },
      include: INCIDENT_INCLUDE,
    });
    if (!raw) return null;
    return this.toDomain(raw);
  }

  private buildWhere(filters?: IncidentFilters): Prisma.IncidentWhereInput {
    if (!filters) return {};
    const where: Prisma.IncidentWhereInput = {};
    if (filters.applicationId) where.applicationId = filters.applicationId;
    if (filters.statusId !== undefined) {
      where.statusHistory = {
        some: { newStatusId: filters.statusId },
      };
    }
    if (filters.severity !== undefined) where.severityId = filters.severity;
    return where;
  }

  async updateStatus(
    id: IncidentId,
    newStatusCode: string,
    reason?: string,
  ): Promise<boolean> {
    const target = await this.prisma.incidentStatus.findUnique({
      where: { code: newStatusCode },
    });
    if (!target)
      throw new NotFoundException(
        `Incident status '${newStatusCode}' not found`,
      );

    const incident = await this.prisma.incident.findUnique({
      where: { id: id.value },
      include: {
        statusHistory: { orderBy: { changedAt: 'desc' }, take: 1 },
      },
    });
    if (!incident) throw new NotFoundException('Incident not found');

    await this.prisma.incidentStatusHistory.create({
      data: {
        incidentId: id.value,
        previousStatusId: incident.statusHistory[0]?.newStatusId,
        newStatusId: target.id,
        changeReason: reason,
      },
    });

    return true;
  }

  private toDomain(raw: any): Incident {
    return new Incident({
      id: new IncidentId(raw.id),
      title: raw.title,
      description: raw.description,
      applicationId: raw.applicationId,
      application: raw.application
        ? new Application({
            id: new ApplicationId(raw.application.id),
            name: raw.application.name,
            code: raw.application.code,
            isActive: raw.application.isActive,
            description: raw.application.description,
          })
        : undefined,
      severityId: raw.severityId,
      severity: raw.severity
        ? new SeverityLevel({
            id: raw.severity.id,
            name: raw.severity.name,
            code: raw.severity.code,
            isActive: raw.severity.isActive,
            color: raw.severity.color,
            isAlertable: raw.severity.isAlertable,
            createdAt: raw.severity.createdAt,
          })
        : undefined,
      status: raw.statusHistory?.[0]?.newStatus
        ? new IncidentStatus({
            id: raw.statusHistory[0].newStatus.id,
            name: raw.statusHistory[0].newStatus.name,
            code: raw.statusHistory[0].newStatus.code,
            isActive: raw.statusHistory[0].newStatus.isActive,
          })
        : undefined,
      assignedToId: raw.assignedToId ?? undefined,
      assignedTo: raw.assignedTo
        ? new User({
            id: raw.assignedTo.id,
            email: raw.assignedTo.email,
            name: raw.assignedTo.name,
            isActive: raw.assignedTo.isActive,
          })
        : undefined,
      createdAt: raw.createdAt,
    });
  }
}
