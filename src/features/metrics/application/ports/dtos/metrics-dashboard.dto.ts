import { ApiProperty } from '@nestjs/swagger';

export class MetricsDashboardDto {
  @ApiProperty({
    example: 8,
    description: 'Total de incidentes en estado resuelto',
  })
  totalResolvedIncidents: number;

  @ApiProperty({
    example: 3,
    description: 'Total de incidentes en estado abierto',
  })
  totalOpenedIncidents: number;

  @ApiProperty({
    example: 142,
    description: 'Total de eventos registrados en el sistema',
  })
  totalEvents: number;

  @ApiProperty({
    example: 27,
    description: 'Total de alertas generadas',
  })
  totalAlerts: number;
}
