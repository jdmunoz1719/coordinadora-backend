import { Global, Module } from '@nestjs/common';
import { PrismaModule } from '../../core/infrastructure/database/postgres/prisma.module';
import { RedisModule } from '../../core/infrastructure/database/redis/redis.module';
import { IEventTypeCachePort } from './application/ports/event-type-cache.port';
import { IEventTypeRepository } from './application/ports/event-type-repository.port';
import { ListEventTypesUseCase } from './application/use-cases/list-event-types.use-case';
import { EventTypeCacheAdapter } from './infrastructure/cache/event-type-cache.adapter';
import { EventTypePrismaRepository } from './infrastructure/repositories/event-type-prisma.repository';
import { EventTypesController } from './presentation/event-types.controller';

@Global()
@Module({
  imports: [PrismaModule, RedisModule],
  controllers: [EventTypesController],
  providers: [
    ListEventTypesUseCase,
    { provide: IEventTypeRepository, useClass: EventTypePrismaRepository },
    { provide: IEventTypeCachePort, useClass: EventTypeCacheAdapter },
  ],
  exports: [IEventTypeRepository],
})
export class EventTypesModule {}
