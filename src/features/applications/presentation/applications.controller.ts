import { Controller, Get } from '@nestjs/common';
import {
  ApiOkResponse,
  ApiOperation,
  ApiTags
} from '@nestjs/swagger';
import { ApplicationListItemDto } from '../application/ports/dtos/application-list-item.dto';
import { ListApplicationsUseCase } from '../application/use-cases/list-applications.use-case';

@Controller('applications')
@ApiTags('Maestros')
export class ApplicationsController {
  constructor(private listApplicationsUseCase: ListApplicationsUseCase) {}

  @Get()
  @ApiOperation({
    summary: 'Listar aplicaciones activas',
    description:
      'Retorna todas las aplicaciones activas registradas en el sistema',
  })
  @ApiOkResponse({
    description: 'Listado de aplicaciones activas',
    type: [ApplicationListItemDto],
  })
  async findAll(): Promise<ApplicationListItemDto[]> {
    return this.listApplicationsUseCase.execute();
  }
}
