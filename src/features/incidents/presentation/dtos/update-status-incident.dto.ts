import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class UpdateStatusIncidentDto {
  @ApiProperty({
    example: 'IN_PROGRESS',
    description: 'Código del nuevo estado del incidente (OPEN, IN_PROGRESS, RESOLVED)',
  })
  @IsString()
  newStatus: string;

  @ApiProperty({
    example: 'Se inició investigación de causa raíz con el equipo de backend',
    description: 'Justificación o motivo del cambio de estado',
  })
  @IsString()
  reason: string;
}
