import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiExtraModels,
  ApiOkResponse,
  ApiOperation,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { PaginationResponseDto } from 'src/core/application/dtos/pagination-response.dto';
import { ApiPaginatedResponse } from 'src/core/presentation/decorators/api-paginated-response.decorator';
import { EventListItemDto } from '../application/ports/dtos/event-list-item.dto';
import { TotalEventsByApplicationDto } from '../application/ports/dtos/total-events-by-application.dto';
import { TotalEventsBySeverityDto } from '../application/ports/dtos/total-events-by-severity.dto';
import { CreateEventUseCase } from '../application/use-cases/create-event/create-event.use-case';
import { ListEventsUseCase } from '../application/use-cases/list-events/list-events.use-case';
import { ListTotalEventsByApplicationUseCase } from '../application/use-cases/list-total-events-by-application/list-total-events-by-application.use-case';
import { ListTotalEventsBySeverityUseCase } from '../application/use-cases/list-total-events-by-severity/list-total-events-by-severity.use-case';
import { CreateEventDto } from './dtos/create-event.dto';
import { ListEventsFilterDto } from './dtos/list-events-filter.dto';

@Controller('events')
@ApiTags('Eventos')
@ApiExtraModels(PaginationResponseDto, EventListItemDto)
export class EventsController {
  constructor(
    private listTotalEventsByApplicationUseCase: ListTotalEventsByApplicationUseCase,
    private listTotalEventsBySeverityUseCase: ListTotalEventsBySeverityUseCase,
    private createEventUseCase: CreateEventUseCase,
    private listEventsUseCase: ListEventsUseCase,
  ) {}

  @Get()
  @ApiOperation({
    summary: 'Listar eventos paginados',
    description: 'Retorna una lista paginada de eventos con filtros opcionales',
  })
  @ApiQuery({ name: 'page', required: false, example: 1, description: 'Número de página (inicia en 1)' })
  @ApiQuery({ name: 'limit', required: false, example: 10, description: 'Cantidad de registros por página' })
  @ApiQuery({ name: 'applicationId', required: false, description: 'Filtrar por ID de aplicación' })
  @ApiQuery({ name: 'severityId', required: false, description: 'Filtrar por ID de severidad' })
  @ApiQuery({ name: 'eventTypeId', required: false, description: 'Filtrar por ID de tipo de evento' })
  @ApiQuery({ name: 'occurredAt', required: false, description: 'Filtrar por fecha de ocurrencia (YYYY-MM-DD)' })
  @ApiPaginatedResponse(EventListItemDto)
  async findAll(@Query() filter: ListEventsFilterDto) {
    return this.listEventsUseCase.execute(filter);
  }

  @Get('total-by-application')
  @ApiOperation({
    summary: 'Total de eventos por aplicación',
    description: 'Retorna el conteo de eventos agrupado por aplicación',
  })
  @ApiOkResponse({
    description: 'Totales de eventos por aplicación',
    type: [TotalEventsByApplicationDto],
  })
  async totalEventsByApplication() {
    return this.listTotalEventsByApplicationUseCase.execute();
  }

  @Get('total-by-severity')
  @ApiOperation({
    summary: 'Total de eventos por nivel de severidad',
    description: 'Retorna el conteo de eventos agrupado por nivel de severidad',
  })
  @ApiOkResponse({
    description: 'Totales de eventos por severidad',
    type: [TotalEventsBySeverityDto],
  })
  async totalEventsBySeverity() {
    return this.listTotalEventsBySeverityUseCase.execute();
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Registrar un nuevo evento',
    description:
      'Registra un evento operacional generado por una aplicación del sistema',
  })
  @ApiCreatedResponse({
    description:
      'Evento registrado exitosamente. Retorna el ID del evento creado',
    type: String,
  })
  async create(@Body() dto: CreateEventDto) {
    return this.createEventUseCase.execute(dto);
  }
}
