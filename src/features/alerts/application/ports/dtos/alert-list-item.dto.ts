import { ApiProperty } from '@nestjs/swagger';

export class AlertListItemDto {
  @ApiProperty({
    description: 'ID único de la alerta',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  id: string;

  @ApiProperty({
    description: 'ID de la aplicación que generó la alerta',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  applicationId: string;

  @ApiProperty({
    description: 'Nombre de la aplicación',
    example: 'payment-service',
  })
  applicationName: string;

  @ApiProperty({
    description: 'ID del nivel de severidad',
    example: 2,
  })
  severityId: number;

  @ApiProperty({
    description: 'Nombre del nivel de severidad',
    example: 'HIGH',
  })
  severityName: string;

  @ApiProperty({
    description: 'Fecha de creación de la alerta',
    example: '2026-06-25T10:30:00Z',
  })
  createdAt: Date;
}
