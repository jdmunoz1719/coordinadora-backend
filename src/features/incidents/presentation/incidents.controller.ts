import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { PaginationQueryDto } from 'src/common/dtos/pagination-query.dto';
import { CreateIncidentDto } from '../application/dtos/create-incident.dto';
import { UpdateStatusIncidentDto } from '../application/dtos/update-status-incident.dto';
import { IncidentApplicationService } from '../application/services/incident-application.service';

@Controller('incidents')
@ApiTags('Incidentes')
export class IncidentsController {
  constructor(private incidentAppService: IncidentApplicationService) {}

  @Post()
  @ApiOperation({ summary: 'Create new incident' })
  async create(@Body() dto: CreateIncidentDto) {
    return this.incidentAppService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'List all incidents' })
  async findAll(@Query() filter: PaginationQueryDto) {
    return this.incidentAppService.list(filter);
  }

  @Patch(':id/update-status')
  @ApiOperation({ summary: 'Update incident status' })
  async updateStatus(
    @Param('id') id: string,
    @Body() dto: UpdateStatusIncidentDto,
  ) {
    return this.incidentAppService.updateStatus(id, dto);
  }
}
