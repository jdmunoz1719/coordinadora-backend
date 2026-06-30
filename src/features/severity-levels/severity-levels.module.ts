import { Global, Module } from '@nestjs/common';
import { PrismaModule } from '../../core/infrastructure/database/postgres/prisma.module';
import { RedisModule } from '../../core/infrastructure/database/redis/redis.module';
import { ISeverityLevelCachePort } from './application/ports/severity-level-cache.port';
import { ISeverityLevelRepository } from './application/ports/severity-level-repository.port';
import { ListSeverityLevelsUseCase } from './application/use-cases/list-severity-levels.use-case';
import { SeverityLevelCacheAdapter } from './infrastructure/cache/severity-level-cache.adapter';
import { SeverityLevelPrismaRepository } from './infrastructure/repositories/severity-level-prisma.repository';
import { SeverityLevelsController } from './presentation/severity-levels.controller';

@Global()
@Module({
  imports: [PrismaModule, RedisModule],
  controllers: [SeverityLevelsController],
  providers: [
    ListSeverityLevelsUseCase,
    { provide: ISeverityLevelRepository, useClass: SeverityLevelPrismaRepository },
    { provide: ISeverityLevelCachePort, useClass: SeverityLevelCacheAdapter },
  ],
  exports: [ISeverityLevelRepository],
})
export class SeverityLevelsModule {}
