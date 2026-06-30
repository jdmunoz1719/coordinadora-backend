import { ApiProperty } from '@nestjs/swagger';

export class TotalEventsBySeverityDto {
  @ApiProperty({
    example: 'CRITICAL',
    description: 'Nombre del nivel de severidad',
  })
  severityName: string;

  @ApiProperty({
    example: 15,
    description: 'Total de eventos registrados para este nivel de severidad',
  })
  totalEvents: number;

  @ApiProperty({
    example: '#FF0000',
    description: 'Color hexadecimal asociado al nivel de severidad',
  })
  color: string;
}
