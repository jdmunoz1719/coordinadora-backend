import { Injectable } from '@nestjs/common';
import { HealthDomainService } from '../../domain/services/health-domain.service';

@Injectable()
export class HealthApplicationService {
  constructor(private healthDomainService: HealthDomainService) {}

  getHealth() {
    return {
      status: 'UP',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    };
  }

  getReady() {
    return { ready: this.healthDomainService.checkReadiness() };
  }

  getLive() {
    return { live: this.healthDomainService.checkLiveness() };
  }
}
