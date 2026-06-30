import { ApiProperty } from '@nestjs/swagger';
import { IsISO8601, IsNumber, IsString } from 'class-validator';

export class CreateEventDto {
  @ApiProperty({
    example: 'app-uuid-123',
    description: 'Identificador único de la aplicación que generó el evento',
  })
  @IsString()
  applicationId: string;

  @ApiProperty({
    example: 1,
    description: 'Identificador del tipo de evento (ej: 1=ERROR, 2=WARNING, 3=INFO)',
  })
  @IsNumber()
  eventTypeId: number;

  @ApiProperty({
    example: 4,
    description: 'Identificador del nivel de severidad (1=INFO, 2=LOW, 3=MEDIUM, 4=HIGH, 5=CRITICAL)',
  })
  @IsNumber()
  severityId: number;

  @ApiProperty({
    example: 'NullPointerException en UserService.getUser()',
    description: 'Descripción detallada del evento ocurrido',
  })
  @IsString()
  description: string;

  @ApiProperty({
    example: 'trace-789abc-12345',
    description: 'Identificador único de traza para correlacionar el evento con otras solicitudes',
  })
  @IsString()
  traceId: string;

  @ApiProperty({
    example: '2026-06-23T14:30:00Z',
    description: 'Fecha y hora en que ocurrió el evento en formato ISO 8601',
  })
  @IsISO8601()
  occurredAt: string;
}
