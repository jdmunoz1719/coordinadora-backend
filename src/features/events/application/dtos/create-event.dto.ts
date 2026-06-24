import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsISO8601, IsNumber, IsString } from 'class-validator';

export class CreateEventDto {
  @ApiProperty({
    example: 'app-uuid-123',
    description: 'Application ID that generated the event',
  })
  @IsString()
  applicationId: string;

  @ApiProperty({
    example: 1,
    description: 'Event type ID (1=ERROR, 2=WARNING, 3=INFO, etc)',
  })
  @IsNumber()
  eventTypeId: number;

  @ApiProperty({
    example: 4,
    description: 'Severity level ID (1=INFO, 2=LOW, 3=MEDIUM, 4=HIGH, 5=CRITICAL)',
  })
  @IsNumber()
  severityId: number;

  @ApiProperty({
    example: 'NullPointerException in UserService.getUser() method',
    description: 'Description of the event',
  })
  @IsString()
  description: string;

  @ApiProperty({
    example: 'trace-789abc-12345',
    description: 'Unique trace ID for event correlation',
  })
  @IsString()
  traceId: string;

  @ApiProperty({
    example: '2026-06-23T14:30:00Z',
    description: 'ISO 8601 timestamp when the event occurred',
  })
  @IsISO8601()
  occurredAt: string;
}
