import { Injectable } from '@nestjs/common';
import { PaginationQueryDto } from 'src/common/dtos/pagination-query.dto';
import { PaginationHelper } from '../../../../common/helpers/pagination.helper';
import { PrismaService } from '../../../../infrastructure/database/postgres/services/prisma.service';
import { IEventRepository } from '../../application/ports/event-repository.port';
import { Event } from '../../domain/entities/event.entity';
import { EventId } from '../../domain/value-objects/event-id.vo';

/**
 * EventRepository: PostgreSQL storage
 *
 * Stores event REFERENCES for:
 * - FK relationships (incident_events)
 * - Query joins with incidents/alerts
 *
 * Full event documents stored in MongoDB
 */
@Injectable()
export class EventRepository implements IEventRepository {
  constructor(private prisma: PrismaService) {}

  async create(event: Event): Promise<void> {
    const props = event.toPrimitives();
    await this.prisma.event.create({
      data: {
        id: props.id.value,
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

  async findByIds(ids: string[]): Promise<Event[]> {
    const items = await this.prisma.event.findMany({
      where: { id: { in: ids } },
    });

    return items.map((item) => this.mapToEntity(item));
  }

  async findAll(
    filter: PaginationQueryDto,
  ): Promise<{ items: Event[]; total: number }> {
    const skip = PaginationHelper.calculateSkip(
      filter.getPage(),
      filter.getLimit(),
    );

    const [items, total] = await Promise.all([
      this.prisma.event.findMany({
        skip,
        take: filter.getLimit(),
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.event.count(),
    ]);

    return {
      items: items.map(this.mapToEntity),
      total,
    };
  }

  private mapToEntity(raw: any): Event {
    return new Event({
      applicationId: raw.applicationId,
      eventTypeId: raw.eventTypeId,
      description: raw.description,
      severityId: raw.severityId,
      occurredAt: raw.occurredAt,
      createdAt: raw.createdAt,
      id: new EventId(raw.id),
      traceId: raw.traceId,
    });
  }
}
