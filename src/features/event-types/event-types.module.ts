import { Global, Module } from '@nestjs/common';
import { PrismaModule } from '../../infrastructure/database/postgres/prisma.module';
import { IEventTypeRepository } from './application/ports/event-type-repository.port';
import { EventTypeRepository } from './infrastructure/persistence/event-type.repository';

@Global()
@Module({
  imports: [PrismaModule],
  providers: [{ provide: IEventTypeRepository, useClass: EventTypeRepository }],
  exports: [IEventTypeRepository],
})
export class EventTypesModule {}
