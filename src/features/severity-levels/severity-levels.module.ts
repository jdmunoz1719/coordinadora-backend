import { Global, Module } from '@nestjs/common';
import { PrismaModule } from '../../infrastructure/database/postgres/prisma.module';
import { ISeverityLevelRepository } from './application/ports/severity-level-repository.port';
import { SeverityLevelRepository } from './infrastructure/persistence/severity-level.repository';

@Global()
@Module({
  imports: [PrismaModule],
  providers: [{ provide: ISeverityLevelRepository, useClass: SeverityLevelRepository }],
  exports: [ISeverityLevelRepository],
})
export class SeverityLevelsModule {}
