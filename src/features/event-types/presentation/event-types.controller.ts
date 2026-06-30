import { Controller, Get } from '@nestjs/common';
import {
  ApiOkResponse,
  ApiOperation,
  ApiTags
} from '@nestjs/swagger';
import { EventTypeListItemDto } from '../application/ports/dtos/event-type-list-item.dto';
import { ListEventTypesUseCase } from '../application/use-cases/list-event-types.use-case';

@Controller('event-types')
@ApiTags('Maestros')
export class EventTypesController {
  constructor(private listEventTypesUseCase: ListEventTypesUseCase) {}

  @Get()
  @ApiOperation({
    summary: 'Listar tipos de evento activos',
    description: 'Retorna todos los tipos de evento disponibles en el sistema',
  })
  @ApiOkResponse({
    description: 'Listado de tipos de evento activos',
    type: [EventTypeListItemDto],
  })
  async findAll(): Promise<EventTypeListItemDto[]> {
    return this.listEventTypesUseCase.execute();
  }
}
