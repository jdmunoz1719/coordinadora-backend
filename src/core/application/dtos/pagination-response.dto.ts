import { ApiProperty } from '@nestjs/swagger';

export class PaginationResponseDto<T> {
  @ApiProperty({
    description: 'Array de items retornados',
    isArray: true,
    example: [],
  })
  data: T[];

  @ApiProperty({
    description: 'Total de registros en la base de datos',
    example: 42,
  })
  total: number;

  @ApiProperty({
    description: 'Número de página actual (comienza en 1)',
    example: 1,
  })
  page: number;

  @ApiProperty({
    description: 'Cantidad de items por página',
    example: 10,
  })
  limit: number;

  @ApiProperty({
    description: 'Total de páginas disponibles',
    example: 5,
  })
  totalPages: number;

  @ApiProperty({
    description: 'Indica si existe una página siguiente',
    example: true,
  })
  hasNextPage: boolean;

  @ApiProperty({
    description: 'Indica si existe una página anterior',
    example: false,
  })
  hasPreviousPage: boolean;

  constructor(data: T[], total: number, page: number, limit: number) {
    this.data = data;
    this.total = total;
    this.page = page;
    this.limit = limit;
    this.totalPages = Math.ceil(total / limit);
    this.hasNextPage = page < this.totalPages;
    this.hasPreviousPage = page > 1;
  }
}
