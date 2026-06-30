import { BullModule } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';
import { PrismaModule } from '../../core/infrastructure/database/postgres/prisma.module';
import { RedisModule } from '../../core/infrastructure/database/redis/redis.module';
import { IEventCachePort } from './application/ports/event-cache.port';
import { IEventNotifier } from './application/ports/event-notifier.port';
import { IEventPublisher } from './application/ports/event-publisher.port';
import { IEventRepository } from './application/ports/event-repository.port';
import { IApplicationProviderPort } from './application/ports/providers/application-provider.port';
import { IEventTypeProviderPort } from './application/ports/providers/event-type-provider.port';
import { ISeverityLevelProviderPort } from './application/ports/providers/severity-level-provider.port';
import { CreateEventUseCase } from './application/use-cases/create-event/create-event.use-case';
import { ListEventsUseCase } from './application/use-cases/list-events/list-events.use-case';
import { ListTotalEventsByApplicationUseCase } from './application/use-cases/list-total-events-by-application/list-total-events-by-application.use-case';
import { ListTotalEventsBySeverityUseCase } from './application/use-cases/list-total-events-by-severity/list-total-events-by-severity.use-case';
import { EventCacheAdapter } from './infrastructure/cache/event-cache.adapter';
import { EventNotifierAdapter } from './infrastructure/messaging/event-notifier/event-notifier.adapter';
import { EventPublisherAdapter } from './infrastructure/messaging/event-publisher/event-publisher.adapter';
import { EventStatsProcessor } from './infrastructure/processors/event-stats.processor';
import { ApplicationProviderRepository } from './infrastructure/providers/application-provider.repository';
import { EventTypeProviderRepository } from './infrastructure/providers/event-type-provider.repository';
import { SeverityLevelProviderRepository } from './infrastructure/providers/severity-level-provider.repository';
import { EventPrismaRepository } from './infrastructure/respositories/event-prisma.repository';
import { EventsController } from './presentation/events.controller';

@Module({
  imports: [
    PrismaModule,
    RedisModule,
    BullModule.registerQueue({ name: 'alerts' }),
    BullModule.registerQueue({ name: 'events' }),
  ],
  controllers: [EventsController],
  providers: [
    ListTotalEventsByApplicationUseCase,
    ListTotalEventsBySeverityUseCase,
    CreateEventUseCase,
    ListEventsUseCase,
    EventStatsProcessor,

    { provide: IEventRepository, useClass: EventPrismaRepository },
    { provide: IEventPublisher, useClass: EventPublisherAdapter },
    { provide: IEventNotifier, useClass: EventNotifierAdapter },
    { provide: IEventCachePort, useClass: EventCacheAdapter },
    { provide: ISeverityLevelProviderPort, useClass: SeverityLevelProviderRepository },
    { provide: IApplicationProviderPort, useClass: ApplicationProviderRepository },
    { provide: IEventTypeProviderPort, useClass: EventTypeProviderRepository },
  ],
  exports: [IEventRepository],
})
export class EventsModule {}
