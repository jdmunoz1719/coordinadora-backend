import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../infrastructure/database/postgres/services/prisma.service';
import { IEventTypeRepository } from '../../application/ports/event-type-repository.port';
import { EventType } from '../../domain/entities/event-type.entity';

@Injectable()
export class EventTypeRepository implements IEventTypeRepository {
  constructor(private prisma: PrismaService) {}

  async findById(id: number): Promise<EventType | null> {
    const raw = await this.prisma.eventType.findUnique({ where: { id } });
    return raw ? this.mapToEntity(raw) : null;
  }

  async findAll(): Promise<EventType[]> {
    const items = await this.prisma.eventType.findMany({
      where: { isActive: true },
    });
    return items.map((raw) => this.mapToEntity(raw));
  }

  async existsById(id: number): Promise<boolean> {
    const count = await this.prisma.eventType.count({
      where: { id, isActive: true },
    });
    return count > 0;
  }

  private mapToEntity(raw: any): EventType {
    return new EventType({
      id: raw.id,
      name: raw.name,
      code: raw.code,
      isActive: raw.isActive,
    });
  }
}
