import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { SeverityLevelListItemDto } from '../application/ports/dtos/severity-level-list-item.dto';
import { ListSeverityLevelsUseCase } from '../application/use-cases/list-severity-levels.use-case';

@Controller('severity-levels')
@ApiTags('Maestros')
export class SeverityLevelsController {
  constructor(private listSeverityLevelsUseCase: ListSeverityLevelsUseCase) {}

  @Get()
  @ApiOperation({
    summary: 'Listar niveles de severidad activos',
    description:
      'Retorna todos los niveles de severidad disponibles en el sistema',
  })
  @ApiOkResponse({
    description: 'Listado de niveles de severidad activos',
    type: [SeverityLevelListItemDto],
  })
  async findAll(): Promise<SeverityLevelListItemDto[]> {
    return this.listSeverityLevelsUseCase.execute();
  }
}
