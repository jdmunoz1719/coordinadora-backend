import { Injectable } from '@nestjs/common';
import { PaginationHelper } from 'src/common/helpers/pagination.helper';
import { PaginationResponseDto } from 'src/core/application/dtos/pagination-response.dto';
import { PrismaService } from 'src/core/infrastructure/database/postgres/services/prisma.service';
import { EventListItemDto } from 'src/features/events/application/ports/dtos/event-list-item.dto';
import { TotalEventsByApplicationDto } from 'src/features/events/application/ports/dtos/total-events-by-application.dto';
import { TotalEventsBySeverityDto } from 'src/features/events/application/ports/dtos/total-events-by-severity.dto';
import { IEventRepository } from 'src/features/events/application/ports/event-repository.port';
import { EventEntity } from 'src/features/events/domain/entities/event.entity';
import { ListEventsFilterDto } from 'src/features/events/presentation/dtos/list-events-filter.dto';

@Injectable()
export class EventPrismaRepository implements IEventRepository {
  constructor(private prisma: PrismaService) {}

  async create(event: EventEntity): Promise<void> {
    const props = event.toPrimitives();
    await this.prisma.event.create({
      data: {
        id: props.id,
        traceId: props.traceId,
        applicationId: props.applicationId,
        eventTypeId: props.eventTypeId,
        severityId: props.severityId,
        description: props.description,
        createdAt: props.createdAt,
        occurredAt: props.occurredAt,
      },
    });
  }

  async existsByIds(ids: string[]): Promise<string[]> {
    const items = await this.prisma.event.findMany({
      where: { id: { in: ids } },
      select: { id: true },
    });
    return items.map((item) => item.id);
  }

  async findAll(
    filter: ListEventsFilterDto,
  ): Promise<PaginationResponseDto<EventListItemDto>> {
    const skip = PaginationHelper.calculateSkip(
      filter.getPage(),
      filter.getLimit(),
    );

    const where = {
      ...(filter.applicationId && { applicationId: filter.applicationId }),
      ...(filter.severityId && { severityId: filter.severityId }),
      ...(filter.eventTypeId && { eventTypeId: filter.eventTypeId }),
      ...(filter.occurredAt && {
        occurredAt: {
          gte: new Date(`${filter.occurredAt}T00:00:00.000Z`),
          lt: new Date(`${filter.occurredAt}T23:59:59.999Z`),
        },
      }),
    };

    const [events, total] = await this.prisma.$transaction([
      this.prisma.event.findMany({
        where,
        skip,
        take: filter.getLimit(),
        orderBy: { createdAt: 'desc' },
        include: {
          application: { select: { name: true } },
          eventType: { select: { name: true } },
          severity: { select: { color: true, name: true } },
        },
      }),
      this.prisma.event.count({ where }),
    ]);

    return new PaginationResponseDto(
      events.map(
        (event) =>
          ({
            applicationName: event.application.name,
            eventTypeName: event.eventType.name,
            applicationId: event.applicationId,
            severityColor: event.severity.color,
            severityName: event.severity.name,
            eventTypeId: event.eventTypeId,
            description: event.description,
            severityId: event.severityId,
            occurredAt: event.occurredAt,
            createdAt: event.createdAt,
            traceId: event.traceId,
            id: event.id,
          }) as EventListItemDto,
      ),
      total,
      filter.getPage(),
      filter.getLimit(),
    );
  }

  async totalEventsByApplication(): Promise<TotalEventsByApplicationDto[]> {
    const applications = await this.prisma.application.findMany({
      orderBy: { name: 'desc' },
      select: {
        name: true,
        id: true,
        _count: { select: { events: true } },
      },
      where: { events: { some: {} } },
    });

    return applications.map((application) => ({
      totalEvents: application._count.events,
      applicationName: application.name,
    })) as TotalEventsByApplicationDto[];
  }

  async totalEventsBySeverity(): Promise<TotalEventsBySeverityDto[]> {
    const severities = await this.prisma.severityLevel.findMany({
      orderBy: { name: 'desc' },
      select: {
        color: true,
        name: true,
        _count: { select: { events: true } },
      },
      where: { events: { some: {} } },
    });

    return severities.map((severity) => ({
      totalEvents: severity._count.events,
      severityName: severity.name,
      color: severity.color,
    })) as TotalEventsBySeverityDto[];
  }
}
