import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { AlertApplicationService } from '../application/services/alert-application.service';

@Controller('alerts')
@ApiTags('Alertas')
export class AlertsController {
  constructor(private alertAppService: AlertApplicationService) {}

  @Get()
  @ApiOperation({ summary: 'List alerts with filters' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  @ApiQuery({ name: 'statusId', required: false, example: 1, description: 'Alert status ID' })
  @ApiQuery({ name: 'severity', required: false, example: 4, description: 'Severity level ID' })
  @ApiQuery({ name: 'applicationId', required: false, example: 'app-uuid-123', description: 'Application ID' })
  @ApiQuery({ name: 'eventTypeId', required: false, example: 1, description: 'Event type ID' })
  @ApiQuery({ name: 'dateFrom', required: false, example: '2026-06-20T00:00:00Z', description: 'ISO 8601 start date' })
  @ApiQuery({ name: 'dateTo', required: false, example: '2026-06-23T23:59:59Z', description: 'ISO 8601 end date' })
  async findAll(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('statusId') statusId?: string,
    @Query('severity') severity?: string,
    @Query('applicationId') applicationId?: string,
    @Query('eventTypeId') eventTypeId?: string,
    @Query('dateFrom') dateFrom?: string,
    @Query('dateTo') dateTo?: string,
  ) {
    return this.alertAppService.list(
      { page: Number(page), limit: Number(limit) },
      {
        statusId: statusId ? Number(statusId) : undefined,
        severity: severity ? Number(severity) : undefined,
        applicationId,
        eventTypeId: eventTypeId ? Number(eventTypeId) : undefined,
        dateFrom: dateFrom ? new Date(dateFrom) : undefined,
        dateTo: dateTo ? new Date(dateTo) : undefined,
      },
    );
  }
}
