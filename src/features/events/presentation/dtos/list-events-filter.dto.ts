import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDateString, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { PaginationQueryDto } from 'src/core/application/dtos/pagination-query.dto';

export class ListEventsFilterDto extends PaginationQueryDto {
  @ApiProperty({
    description: 'Filtrar por ID de aplicación',
    example: '123e4567-e89b-12d3-a456-426614174000',
    required: false,
  })
  @IsOptional()
  @IsString()
  applicationId?: string;

  @ApiProperty({
    description: 'Filtrar por ID de severidad',
    example: 2,
    required: false,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  severityId?: number;

  @ApiProperty({
    description: 'Filtrar por ID de tipo de evento',
    example: 1,
    required: false,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  eventTypeId?: number;

  @ApiProperty({
    description: 'Filtrar por fecha de ocurrencia (YYYY-MM-DD)',
    example: '2026-06-26',
    required: false,
  })
  @IsOptional()
  @IsDateString()
  occurredAt?: string;
}
