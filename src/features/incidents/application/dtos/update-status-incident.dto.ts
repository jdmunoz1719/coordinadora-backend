import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class UpdateStatusIncidentDto {
  @ApiProperty({
    example: 'IN_PROGRESS',
    description: 'New status code (OPEN, IN_PROGRESS, RESOLVED)',
  })
  @IsString()
  newStatus: string;

  @ApiProperty({
    example: 'Started investigating root cause with backend team',
    description: 'Reason for status change',
  })
  @IsString()
  reason: string;
}
