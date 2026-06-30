import { ApiProperty } from '@nestjs/swagger';

export class EventTypeListItemDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Database Error' })
  name: string;

  @ApiProperty({ example: 'DB_ERROR' })
  code: string;
}
