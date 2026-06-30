import { ApiProperty } from '@nestjs/swagger';

export class EventListItemDto {
  @ApiProperty({
    description: 'ID único del evento',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  id: string;

  @ApiProperty({
    description: 'ID de la aplicación que generó el evento',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  applicationId: string;

  @ApiProperty({
    description: 'Nombre de la aplicación',
    example: 'email-service',
  })
  applicationName: string;

  @ApiProperty({
    description: 'ID del tipo de evento',
    example: 3,
  })
  eventTypeId: number;

  @ApiProperty({
    description: 'Nombre del tipo de evento',
    example: 'ERROR',
  })
  eventTypeName: string;

  @ApiProperty({
    description: 'ID del nivel de severidad',
    example: 1,
  })
  severityId: number;

  @ApiProperty({
    description: 'Nombre del nivel de severidad',
    example: 'CRITICAL',
  })
  severityName: string;

  @ApiProperty({
    description: 'Color del nivel de severidad',
    example: '#00AA00',
  })
  severityColor: string;

  @ApiProperty({
    description: 'Descripción detallada del evento',
    example: 'SMTP connection refused on mail server',
  })
  description: string;

  @ApiProperty({
    description: 'ID de trazabilidad único para rastrear la transacción',
    example: 'trace-123456789abcdef',
  })
  traceId: string;

  @ApiProperty({
    description: 'Fecha y hora en que ocurrió el evento',
    example: '2026-06-25T10:25:00Z',
  })
  occurredAt: Date;

  @ApiProperty({
    description: 'Fecha de creación del registro del evento',
    example: '2026-06-25T10:30:00Z',
  })
  createdAt: Date;
}
