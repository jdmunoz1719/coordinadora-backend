import { Controller, Get } from '@nestjs/common';
import {
  ApiOkResponse,
  ApiOperation,
  ApiTags
} from '@nestjs/swagger';
import { IncidentStatusListItemDto } from '../application/ports/dtos/incident-status-list-item.dto';
import { ListIncidentStatusesUseCase } from '../application/use-cases/list-incident-statuses.use-case';

@Controller('incident-statuses')
@ApiTags('Maestros')
export class IncidentStatusesController {
  constructor(
    private listIncidentStatusesUseCase: ListIncidentStatusesUseCase,
  ) {}

  @Get()
  @ApiOperation({
    summary: 'Listar estados de incidente activos',
    description: 'Retorna todos los estados posibles de un incidente',
  })
  @ApiOkResponse({
    description: 'Listado de estados de incidente activos',
    type: [IncidentStatusListItemDto],
  })
  async findAll(): Promise<IncidentStatusListItemDto[]> {
    return this.listIncidentStatusesUseCase.execute();
  }
}
