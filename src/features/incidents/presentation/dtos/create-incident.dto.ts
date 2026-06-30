import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsInt, IsOptional, IsString } from 'class-validator';

export class CreateIncidentDto {
  @ApiProperty({
    example: 'Timeout en conexión a base de datos',
    description: 'Título descriptivo del incidente',
  })
  @IsString()
  title: string;

  @ApiProperty({
    example: 'El pool de conexiones está agotado, todas las 50 conexiones están en uso',
    description: 'Descripción detallada del incidente y su impacto',
  })
  @IsString()
  description: string;

  @ApiProperty({
    example: 'app-uuid-123',
    description: 'Identificador de la aplicación afectada por el incidente',
  })
  @IsString()
  applicationId: string;

  @ApiProperty({
    example: 2,
    description: 'Identificador del nivel de severidad (1=INFO, 2=LOW, 3=MEDIUM, 4=HIGH, 5=CRITICAL)',
  })
  @IsInt()
  severityId: number;

  @ApiProperty({
    example: 'user-uuid-456',
    description: 'Identificador del usuario responsable de atender el incidente',
    required: false,
  })
  @IsOptional()
  @IsString()
  assignedToId: string;

  @ApiProperty({
    example: ['event-uuid-1', 'event-uuid-2'],
    description: 'Lista de identificadores de eventos que originaron este incidente',
    required: false,
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  sourceEventIds?: string[];
}
