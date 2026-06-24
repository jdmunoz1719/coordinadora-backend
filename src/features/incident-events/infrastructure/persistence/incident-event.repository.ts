import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../infrastructure/database/postgres/services/prisma.service';
import { IIncidentEventRepository } from '../../application/ports/incident-event-repository.port';
import { IncidentEvent } from '../../domain/entities/incident-event.entity';

@Injectable()
export class IncidentEventRepository implements IIncidentEventRepository {
  constructor(private prisma: PrismaService) {}

  async create(incidentEvent: IncidentEvent): Promise<void> {
    const props = incidentEvent.toPrimitives();
    await this.prisma.incidentEvent.create({
      data: {
        incidentId: props.incidentId,
        eventId: props.eventId,
      },
    });
  }

  async findByIncidentId(incidentId: string): Promise<IncidentEvent[]> {
    const items = await this.prisma.incidentEvent.findMany({
      where: { incidentId },
      orderBy: { createdAt: 'desc' },
    });
    return items.map((raw) => new IncidentEvent({
      incidentId: raw.incidentId,
      eventId: raw.eventId,
      createdAt: raw.createdAt,
    }));
  }

  async findByEventId(eventId: string): Promise<IncidentEvent[]> {
    const items = await this.prisma.incidentEvent.findMany({
      where: { eventId },
      orderBy: { createdAt: 'desc' },
    });
    return items.map((raw) => new IncidentEvent({
      incidentId: raw.incidentId,
      eventId: raw.eventId,
      createdAt: raw.createdAt,
    }));
  }

  async deleteByIncidentAndEvent(incidentId: string, eventId: string): Promise<void> {
    await this.prisma.incidentEvent.delete({
      where: {
        incidentId_eventId: {
          incidentId,
          eventId,
        },
      },
    });
  }
}
