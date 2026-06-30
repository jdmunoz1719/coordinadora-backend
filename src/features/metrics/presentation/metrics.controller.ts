import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { MetricsDashboardDto } from '../application/ports/dtos/metrics-dashboard.dto';
import { MetricsDashboardUseCase } from '../application/use-cases/metrics-dashboard.use-case';

@Controller('metrics')
@ApiTags('Métricas')
export class MetricsController {
  constructor(private metricsDashboardUseCase: MetricsDashboardUseCase) {}

  @Get()
  @ApiOperation({
    summary: 'Obtener métricas del dashboard',
    description: 'Retorna conteos globales de incidentes, eventos y alertas para el panel de control',
  })
  @ApiOkResponse({
    description: 'Métricas del dashboard obtenidas exitosamente',
    type: MetricsDashboardDto,
  })
  async findAll(): Promise<MetricsDashboardDto> {
    return this.metricsDashboardUseCase.execute();
  }
}
