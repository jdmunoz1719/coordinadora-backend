import { EventType } from '../../domain/entities/event-type.entity';

export abstract class IEventTypeRepository {
  abstract findById(id: number): Promise<EventType | null>;
  abstract findAll(): Promise<EventType[]>;
  abstract existsById(id: number): Promise<boolean>;
}
