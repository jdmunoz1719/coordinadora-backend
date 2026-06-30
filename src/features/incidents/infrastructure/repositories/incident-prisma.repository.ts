import { Injectable } from '@nestjs/common';
import { PaginationHelper } from 'src/common/helpers/pagination.helper';
import { PaginationResponseDto } from 'src/core/application/dtos/pagination-response.dto';
import { PrismaService } from 'src/core/infrastructure/database/postgres/services/prisma.service';
import { IncidentForValidationDto } from 'src/features/incidents/application/ports/dtos/incident-for-validation.dto';
import { IncidentListItemDto } from 'src/features/incidents/application/ports/dtos/incident-list-item.dto';
import { IIncidentRepository } from 'src/features/incidents/application/ports/incident-repository.port';
import { IncidentEntity } from 'src/features/incidents/domain/entities/incident.entity';
import { IncidentId } from 'src/features/incidents/domain/value-objects/incident-id.vo';
import { ListIncidentsFilterDto } from 'src/features/incidents/presentation/dtos/list-incidents-filter.dto';
import { ListOpenIncidentsFilterDto } from 'src/features/incidents/presentation/dtos/list-open-incidents-filter.dto';

@Injectable()
export class IncidentPrismaRepository implements IIncidentRepository {
  constructor(private prisma: PrismaService) {}

  async create(incident: IncidentEntity, eventIds?: string[]): Promise<void> {
    const props = incident.toPrimitives();
    await this.prisma.$transaction(async (tx) => {
      await tx.incident.create({
        data: {
          currentStatusId: props!.currentStatusId,
          applicationId: props.applicationId,
          assignedToId: props.assignedToId,
          description: props.description,
          severityId: props.severityId,
          createdAt: props.createdAt,
          id: props.id.value,
          title: props.title,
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

      await tx.incidentStatusHistory.create({
        data: {
          statusId: props.currentStatusId,
          incidentId: props.id.value,
        },
      });
    });
  }

  async existsById(id: IncidentId): Promise<boolean> {
    const count = await this.prisma.incident.count({
      where: { id: id.value },
    });
    return !!count;
  }

  async findAll(
    filter: ListIncidentsFilterDto,
  ): Promise<PaginationResponseDto<IncidentListItemDto>> {
    const skip = PaginationHelper.calculateSkip(
      filter.getPage(),
      filter.getLimit(),
    );

    const where = {
      ...(filter.applicationId && { applicationId: filter.applicationId }),
      ...(filter.severityId && { severityId: filter.severityId }),
      ...(filter.statusId && { currentStatusId: filter.statusId }),
    };

    const [incidents, total] = await this.prisma.$transaction([
      this.prisma.incident.findMany({
        where,
        skip,
        take: filter.getLimit(),
        orderBy: { createdAt: 'desc' },
        include: {
          statusHistory: {
            orderBy: { changedAt: 'desc' as const },
            take: 1,
            select: {
              statusId: true,
              status: {
                select: {
                  color: true,
                  name: true,
                },
              },
            },
          },
          application: {
            select: {
              name: true,
            },
          },
          severity: {
            select: {
              color: true,
              name: true,
            },
          },
          assignedTo: {
            select: {
              name: true,
            },
          },
        },
      }),
      this.prisma.incident.count({ where }),
    ]);

    return new PaginationResponseDto(
      incidents.map((incident) => {
        const currentStatus = incident.statusHistory[0];

        return {
          id: incident.id,
          title: incident.title,
          description: incident.description,
          applicationId: incident.applicationId,
          applicationName: incident.application.name,
          severityId: incident.severityId,
          severityName: incident.severity.name,
          severityColor: incident.severity.color,
          assignedToId: incident.assignedToId,
          assignedName: incident.assignedTo?.name,
          createdAt: incident.createdAt,
          statusColor: currentStatus.status.color,
          statusId: currentStatus.statusId,
          statusName: currentStatus.status.name,
        } as IncidentListItemDto;
      }),
      total,
      filter.getPage(),
      filter.getLimit(),
    );
  }

  async findAllOpen(
    filter: ListOpenIncidentsFilterDto,
  ): Promise<PaginationResponseDto<IncidentListItemDto>> {
    const skip = PaginationHelper.calculateSkip(
      filter.getPage(),
      filter.getLimit(),
    );

    const where = {
      currentStatusId: 1,
      ...(filter.applicationId && { applicationId: filter.applicationId }),
      ...(filter.severityId && { severityId: filter.severityId }),
    };

    const [incidents, total] = await this.prisma.$transaction([
      this.prisma.incident.findMany({
        where,
        skip,
        take: filter.getLimit(),
        orderBy: { createdAt: 'desc' },
        include: {
          statusHistory: {
            orderBy: { changedAt: 'desc' as const },
            take: 1,
            select: {
              statusId: true,
              status: { select: { color: true, name: true } },
            },
          },
          application: { select: { name: true } },
          severity: { select: { color: true, name: true } },
          assignedTo: { select: { name: true } },
        },
      }),
      this.prisma.incident.count({ where }),
    ]);

    return new PaginationResponseDto(
      incidents.map((incident) => {
        const currentStatus = incident.statusHistory[0];
        return {
          id: incident.id,
          title: incident.title,
          description: incident.description,
          applicationId: incident.applicationId,
          applicationName: incident.application.name,
          severityId: incident.severityId,
          severityName: incident.severity.name,
          severityColor: incident.severity.color,
          assignedToId: incident.assignedToId,
          assignedName: incident.assignedTo?.name,
          createdAt: incident.createdAt,
          statusColor: currentStatus.status.color,
          statusId: currentStatus.statusId,
          statusName: currentStatus.status.name,
        } as IncidentListItemDto;
      }),
      total,
      filter.getPage(),
      filter.getLimit(),
    );
  }

  async findByIdForValidation(
    id: IncidentId,
  ): Promise<IncidentForValidationDto | null> {
    const incident = await this.prisma.incident.findUnique({
      where: { id: id.value },
      select: {
        statusHistory: {
          orderBy: { changedAt: 'desc' as const },
          take: 1,
          select: {
            statusId: true,
            status: {
              select: {
                allowTransitionsTo: true,
                code: true,
              },
            },
          },
        },
      },
    });

    if (!incident) return null;

    const currentStatus = incident.statusHistory[0];

    return {
      allowTransitionsTo: currentStatus.status.allowTransitionsTo,
      currentStatusCode: currentStatus.status.code,
      currentStatusId: currentStatus.statusId,
    } as IncidentForValidationDto;
  }

  async updateStatus(
    id: IncidentId,
    newStatusId: number,
    reason?: string,
  ): Promise<void> {
    await this.prisma.$transaction(async (tx) => {
      await tx.incident.update({
        where: { id: id.value },
        data: {
          currentStatusId: newStatusId,
        },
      });

      await tx.incidentStatusHistory.create({
        data: {
          incidentId: id.value,
          statusId: newStatusId,
          changeReason: reason,
        },
      });
    });
  }
}
