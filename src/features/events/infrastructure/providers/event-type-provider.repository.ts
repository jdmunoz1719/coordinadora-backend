import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/infrastructure/database/postgres/services/prisma.service';
import { ApplicationException } from 'src/shared/exceptions/application.exception';
import { IEventTypeProviderPort } from '../../application/ports/providers/event-type-provider.port';

@Injectable()
export class EventTypeProviderRepository implements IEventTypeProviderPort {
  constructor(private readonly prisma: PrismaService) {}

  async validate(eventTypeId: number): Promise<void> {
    const exists = await this.prisma.eventType.findUnique({
      where: { id: eventTypeId },
      select: { id: true },
    });
    if (!exists) {
      throw new ApplicationException(
        'EVENT_TYPE_NOT_FOUND',
        `Event type ${eventTypeId} not found`,
      );
    }
  }
}
