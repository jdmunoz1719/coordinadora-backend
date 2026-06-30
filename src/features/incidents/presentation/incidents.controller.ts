import {
    Body,
    Controller,
    Get,
    HttpCode,
    HttpStatus,
    Param,
    Patch,
    Post,
    Query,
} from '@nestjs/common';
import {
    ApiCreatedResponse,
    ApiExtraModels,
    ApiOkResponse,
    ApiOperation,
    ApiParam,
    ApiQuery,
    ApiTags
} from '@nestjs/swagger';
import { PaginationResponseDto } from 'src/core/application/dtos/pagination-response.dto';
import { ApiPaginatedResponse } from 'src/core/presentation/decorators/api-paginated-response.decorator';
import { IncidentListItemDto } from '../application/ports/dtos/incident-list-item.dto';
import { UpdateStatusIncidentUseCase } from '../application/use-cases/update-status-incident.use-case';
import { CreateIncidentUseCase } from './../application/use-cases/create-incident.use-case';
import { ListIncidentsUseCase } from './../application/use-cases/list-incidents.use-case';
import { ListOpenIncidentsUseCase } from './../application/use-cases/list-open-incidents.use-case';
import { CreateIncidentDto } from './dtos/create-incident.dto';
import { ListIncidentsFilterDto } from './dtos/list-incidents-filter.dto';
import { ListOpenIncidentsFilterDto } from './dtos/list-open-incidents-filter.dto';
import { UpdateStatusIncidentDto } from './dtos/update-status-incident.dto';

@Controller('incidents')
@ApiTags('Incidentes')
@ApiExtraModels(PaginationResponseDto, IncidentListItemDto)
export class IncidentsController {
  constructor(
    private updateStatusIncidentUseCase: UpdateStatusIncidentUseCase,
    private createIncidentUseCase: CreateIncidentUseCase,
    private listIncidentsUseCase: ListIncidentsUseCase,
    private listOpenIncidentsUseCase: ListOpenIncidentsUseCase,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Crear un nuevo incidente',
    description:
      'Registra un incidente operacional y lo asigna a un responsable opcionalmente',
  })
  @ApiCreatedResponse({
    description: 'Incidente creado exitosamente. Retorna el ID del incidente',
    type: String,
  })
  async create(@Body() dto: CreateIncidentDto) {
    return this.createIncidentUseCase.execute(dto);
  }

  @Get()
  @ApiOperation({
    summary: 'Listar incidentes paginados',
    description:
      'Retorna una lista paginada de incidentes con filtros opcionales',
  })
  @ApiQuery({ name: 'page', required: false, example: 1, description: 'Número de página (inicia en 1)' })
  @ApiQuery({ name: 'limit', required: false, example: 10, description: 'Cantidad de registros por página' })
  @ApiQuery({ name: 'applicationId', required: false, description: 'Filtrar por ID de aplicación' })
  @ApiQuery({ name: 'statusId', required: false, description: 'Filtrar por ID de estado' })
  @ApiQuery({ name: 'severityId', required: false, description: 'Filtrar por ID de severidad' })
  @ApiPaginatedResponse(IncidentListItemDto)
  async findAll(@Query() filter: ListIncidentsFilterDto) {
    return this.listIncidentsUseCase.execute(filter);
  }

  @Get('open')
  @ApiOperation({
    summary: 'Listar incidentes abiertos',
    description: 'Retorna incidentes en estado OPEN con filtros opcionales por aplicación y severidad',
  })
  @ApiQuery({ name: 'page', required: false, example: 1, description: 'Número de página (inicia en 1)' })
  @ApiQuery({ name: 'limit', required: false, example: 10, description: 'Cantidad de registros por página' })
  @ApiQuery({ name: 'applicationId', required: false, description: 'Filtrar por ID de aplicación' })
  @ApiQuery({ name: 'severityId', required: false, description: 'Filtrar por ID de severidad' })
  @ApiPaginatedResponse(IncidentListItemDto)
  async findAllOpen(@Query() filter: ListOpenIncidentsFilterDto) {
    return this.listOpenIncidentsUseCase.execute(filter);
  }

  @Patch(':id/update-status')
  @ApiOperation({
    summary: 'Actualizar estado de un incidente',
    description:
      'Cambia el estado de un incidente y registra el motivo del cambio',
  })
  @ApiParam({
    name: 'id',
    description: 'Identificador único del incidente (UUID)',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiOkResponse({
    description: 'Estado del incidente actualizado exitosamente',
  })
  async updateStatus(
    @Param('id') id: string,
    @Body() dto: UpdateStatusIncidentDto,
  ) {
    return this.updateStatusIncidentUseCase.execute(id, dto);
  }
}
