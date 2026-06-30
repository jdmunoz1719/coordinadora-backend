import { ApiProperty } from '@nestjs/swagger';

export class IncidentListItemDto {
  @ApiProperty({
    description: 'ID único del incidente',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  id: string;

  @ApiProperty({
    description: 'Título del incidente',
    example: 'Database connection timeout',
  })
  title: string;

  @ApiProperty({
    description: 'Descripción detallada del incidente',
    example: 'The primary database is not responding to requests',
  })
  description: string;

  @ApiProperty({
    description: 'ID de la aplicación afectada',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  applicationId: string;

  @ApiProperty({
    description: 'Nombre de la aplicación',
    example: 'auth-service',
  })
  applicationName: string;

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
    description: 'Fecha de creación del incidente',
    example: '2026-06-25T10:30:00Z',
  })
  createdAt: Date;

  @ApiProperty({
    description: 'ID del usuario asignado (opcional)',
    example: '789e0123-e89b-12d3-a456-426614174999',
    required: false,
  })
  assignedToId?: string;

  @ApiProperty({
    description: 'Nombre del usuario asignado (opcional)',
    example: 'John Doe',
    required: false,
  })
  assignedName?: string;

  @ApiProperty({
    description: 'ID del estado del incidente',
    example: 1,
  })
  statusId: number;

  @ApiProperty({
    description: 'Color hexadecimal del estado',
    example: '#FF5733',
  })
  statusColor: string;

  @ApiProperty({
    description: 'Nombre del estado del incidente',
    example: 'OPEN',
  })
  statusName: string;
}
