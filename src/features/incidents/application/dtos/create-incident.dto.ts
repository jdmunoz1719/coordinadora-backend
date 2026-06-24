import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsInt, IsOptional, IsString } from 'class-validator';

export class CreateIncidentDto {
  @ApiProperty({
    example: 'Database Connection Timeout',
    description: 'Title of the incident',
  })
  @IsString()
  title: string;

  @ApiProperty({
    example: 'Connection pool exhausted, all 50 connections are in use',
    description: 'Detailed description of the incident',
  })
  @IsString()
  description: string;

  @ApiProperty({
    example: 'app-uuid-123',
    description: 'Application ID that generated the incident',
  })
  @IsString()
  applicationId: string;

  @ApiProperty({
    example: 2,
    description: 'Severity level ID (1=INFO, 2=LOW, 3=MEDIUM, 4=HIGH, 5=CRITICAL)',
  })
  @IsInt()
  severityId: number;

  @ApiProperty({
    example: 'user-uuid-456',
    description: 'User ID to assign the incident to',
    required: false,
  })
  @IsOptional()
  @IsString()
  assignedToId: string;

  @ApiProperty({
    example: ['event-uuid-1', 'event-uuid-2'],
    description: 'Array of source event IDs related to this incident',
    required: false,
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  sourceEventIds?: string[];
}
