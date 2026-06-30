import { ApiProperty } from '@nestjs/swagger';

export class SeverityLevelListItemDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Critical' })
  name: string;

  @ApiProperty({ example: 'CRITICAL' })
  code: string;

  @ApiProperty({ example: '#FF0000' })
  color: string;

  @ApiProperty({ example: true })
  isAlertable: boolean;
}
