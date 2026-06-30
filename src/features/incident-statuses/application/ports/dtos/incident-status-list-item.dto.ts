import { ApiProperty } from '@nestjs/swagger';

export class IncidentStatusListItemDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Abierto' })
  name: string;

  @ApiProperty({ example: 'OPEN' })
  code: string;
}
