import { Controller, Get, Query } from '@nestjs/common';
import {
    ApiExtraModels,
    ApiOperation,
    ApiQuery,
    ApiTags
} from '@nestjs/swagger';
import { PaginationResponseDto } from 'src/core/application/dtos/pagination-response.dto';
import { ApiPaginatedResponse } from 'src/core/presentation/decorators/api-paginated-response.decorator';
import { AlertListItemDto } from '../application/ports/dtos/alert-list-item.dto';
import { ListAlertsUseCase } from './../application/use-cases/list-alerts.use-case';
import { ListAlertsFilterDto } from './dtos/list-alerts-filter.dto';

@Controller('alerts')
@ApiTags('Alertas')
@ApiExtraModels(PaginationResponseDto, AlertListItemDto)
export class AlertsController {
  constructor(private listAlertsUseCase: ListAlertsUseCase) {}

  @Get()
  @ApiOperation({
    summary: 'Listar alertas paginadas',
    description: 'Retorna una lista paginada de alertas con filtros opcionales',
  })
  @ApiQuery({ name: 'page', required: false, example: 1, description: 'Número de página (inicia en 1)' })
  @ApiQuery({ name: 'limit', required: false, example: 10, description: 'Cantidad de registros por página' })
  @ApiQuery({ name: 'applicationId', required: false, description: 'Filtrar por ID de aplicación' })
  @ApiQuery({ name: 'severityId', required: false, description: 'Filtrar por ID de severidad' })
  @ApiQuery({ name: 'statusId', required: false, description: 'Filtrar por ID de estado' })
  @ApiPaginatedResponse(AlertListItemDto)
  async findAll(@Query() filter: ListAlertsFilterDto) {
    return this.listAlertsUseCase.execute(filter);
  }
}
