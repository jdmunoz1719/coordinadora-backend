import { Global, Module } from '@nestjs/common';
import { PrismaModule } from '../../core/infrastructure/database/postgres/prisma.module';
import { RedisModule } from '../../core/infrastructure/database/redis/redis.module';
import { IApplicationCachePort } from './application/ports/application-cache.port';
import { IApplicationRepository } from './application/ports/application-repository.port';
import { ListApplicationsUseCase } from './application/use-cases/list-applications.use-case';
import { ApplicationCacheAdapter } from './infrastructure/cache/application-cache.adapter';
import { ApplicationPrismaRepository } from './infrastructure/repositories/application-prisma.repository';
import { ApplicationsController } from './presentation/applications.controller';

@Global()
@Module({
  imports: [PrismaModule, RedisModule],
  controllers: [ApplicationsController],
  providers: [
    ListApplicationsUseCase,
    { provide: IApplicationRepository, useClass: ApplicationPrismaRepository },
    { provide: IApplicationCachePort, useClass: ApplicationCacheAdapter },
  ],
  exports: [IApplicationRepository],
})
export class ApplicationsModule {}
