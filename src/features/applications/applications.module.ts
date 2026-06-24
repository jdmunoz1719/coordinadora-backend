import { Global, Module } from '@nestjs/common';
import { PrismaModule } from '../../infrastructure/database/postgres/prisma.module';
import { IApplicationRepository } from './application/ports/application-repository.port';
import { ApplicationRepository } from './infrastructure/persistence/application.repository';

@Global()
@Module({
  imports: [PrismaModule],
  providers: [{ provide: IApplicationRepository, useClass: ApplicationRepository }],
  exports: [IApplicationRepository],
})
export class ApplicationsModule {}
