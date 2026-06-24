import { Module } from '@nestjs/common';
import { HealthDomainService } from './domain/services/health-domain.service';
import { HealthApplicationService } from './application/services/health-application.service';
import { HealthController } from './presentation/health.controller';

@Module({
  controllers: [HealthController],
  providers: [HealthDomainService, HealthApplicationService],
})
export class HealthModule {}
