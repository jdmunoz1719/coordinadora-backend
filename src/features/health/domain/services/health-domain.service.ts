import { Injectable } from '@nestjs/common';

@Injectable()
export class HealthDomainService {
  checkHealth(): boolean {
    return true;
  }

  checkReadiness(): boolean {
    return true;
  }

  checkLiveness(): boolean {
    return true;
  }
}
