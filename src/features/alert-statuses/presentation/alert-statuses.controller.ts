import { Controller, Get } from '@nestjs/common';
import {
  ApiOkResponse,
  ApiOperation,
  ApiTags
} from '@nestjs/swagger';
import { AlertStatusListItemDto } from '../application/ports/dtos/alert-status-list-item.dto';
import { ListAlertStatusesUseCase } from '../application/use-cases/list-alert-statuses.use-case';

@Controller('alert-statuses')
@ApiTags('Maestros')
export class AlertStatusesController {
  constructor(private listAlertStatusesUseCase: ListAlertStatusesUseCase) {}

  @Get()
  @ApiOperation({
    summary: 'Listar estados de alerta',
    description: 'Retorna todos los estados posibles de una alerta',
  })
  @ApiOkResponse({
    description: 'Listado de estados de alerta',
    type: [AlertStatusListItemDto],
  })
  async findAll(): Promise<AlertStatusListItemDto[]> {
    return this.listAlertStatusesUseCase.execute();
  }
}
