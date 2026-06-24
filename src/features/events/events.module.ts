import { BullModule } from '@nestjs/bull';
import { Module } from '@nestjs/common';
import { PrismaModule } from '../../infrastructure/database/postgres/prisma.module';
import { RedisModule } from '../../infrastructure/database/redis/redis.module';
import { IEventRepository } from './application/ports/event-repository.port';
import { EventApplicationService } from './application/services/event.application.service';
import { CreateEventUseCase } from './application/use-cases/create-event.use-case';
import { ListEventsUseCase } from './application/use-cases/list-events.use-case';
import { EventRepository } from './infrastructure/persistence/event.repository';
import { EventsController } from './presentation/events.controller';

@Module({
  imports: [
    PrismaModule,
    RedisModule,
    BullModule.registerQueue({ name: 'alerts' }),
  ],
  controllers: [EventsController],
  providers: [
    CreateEventUseCase,
    ListEventsUseCase,
    EventApplicationService,
    { provide: IEventRepository, useClass: EventRepository },
  ],
  exports: [IEventRepository],
})
export class EventsModule {}
