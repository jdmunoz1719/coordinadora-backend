import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { PaginationQueryDto } from 'src/core/application/dtos/pagination-query.dto';

export class ListIncidentsFilterDto extends PaginationQueryDto {
  @ApiProperty({
    description: 'Filtrar por ID de aplicación',
    example: '123e4567-e89b-12d3-a456-426614174000',
    required: false,
  })
  @IsOptional()
  @IsString()
  applicationId?: string;

  @ApiProperty({
    description: 'Filtrar por ID de estado',
    example: 1,
    required: false,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  statusId?: number;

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
}
