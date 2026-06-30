import { ApiProperty } from '@nestjs/swagger';

export class ApplicationListItemDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  id: string;

  @ApiProperty({ example: 'auth-service' })
  name: string;

  @ApiProperty({ example: 'AUTH' })
  code: string;
}
