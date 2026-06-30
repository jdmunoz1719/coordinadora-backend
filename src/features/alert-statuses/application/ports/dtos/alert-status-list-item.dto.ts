import { ApiProperty } from '@nestjs/swagger';

export class AlertStatusListItemDto {
  @ApiProperty({
    example: 1,
    description: 'Identificador único del estado de alerta',
  })
  id: number;

  @ApiProperty({
    example: 'Pendiente',
    description: 'Nombre descriptivo del estado de alerta',
  })
  name: string;

  @ApiProperty({
    example: 'PENDING',
    description: 'Código del estado de alerta usado internamente',
  })
  code: string;
}
