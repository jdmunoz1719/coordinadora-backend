import { ApiProperty } from '@nestjs/swagger';

export class TotalEventsByApplicationDto {
  @ApiProperty({
    example: 'auth-service',
    description: 'Nombre de la aplicación',
  })
  applicationName: string;

  @ApiProperty({
    example: 42,
    description: 'Total de eventos registrados para esta aplicación',
  })
  totalEvents: number;
}
