import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { HealthApplicationService } from '../application/services/health-application.service';

@Controller('health')
@ApiTags('Health')
export class HealthController {
  constructor(private healthAppService: HealthApplicationService) {}

  @Get()
  @ApiOperation({ summary: 'Health check' })
  health() {
    return this.healthAppService.getHealth();
  }

  @Get('ready')
  @ApiOperation({ summary: 'Readiness probe' })
  ready() {
    return this.healthAppService.getReady();
  }

  @Get('live')
  @ApiOperation({ summary: 'Liveness probe' })
  live() {
    return this.healthAppService.getLive();
  }
}
