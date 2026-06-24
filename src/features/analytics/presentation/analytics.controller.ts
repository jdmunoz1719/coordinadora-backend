import { Controller, Get, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { AnalyticsApplicationService } from '../application/services/analytics-application.service';
import { AnalyticsFilters } from '../application/ports/analytics-repository.port';

@Controller('analytics')
@ApiTags('Analytics')
export class AnalyticsController {
  constructor(private analyticsService: AnalyticsApplicationService) {}

  @Get('metrics')
  @ApiOperation({ summary: 'Dashboard metrics (open/resolved incidents, events 24h, pending alerts)' })
  @ApiQuery({ name: 'applicationId', required: false, example: 'app-uuid-123' })
  @ApiQuery({ name: 'severityId', required: false, example: 4 })
  async getMetrics(@Query() query: Record<string, string>) {
    return this.analyticsService.getMetrics(this.parseFilters(query));
  }

  @Get('events-by-application')
  @ApiOperation({ summary: 'Event count grouped by application' })
  @ApiQuery({ name: 'applicationId', required: false, example: 'app-uuid-123' })
  @ApiQuery({ name: 'severityId', required: false, example: 4 })
  @ApiQuery({ name: 'dateFrom', required: false, example: '2026-06-20T00:00:00Z' })
  @ApiQuery({ name: 'dateTo', required: false, example: '2026-06-23T23:59:59Z' })
  async getEventsByApplication(@Query() query: Record<string, string>) {
    return this.analyticsService.getEventsByApplication(this.parseFilters(query));
  }

  @Get('events-by-severity')
  @ApiOperation({ summary: 'Event count grouped by severity' })
  @ApiQuery({ name: 'applicationId', required: false, example: 'app-uuid-123' })
  @ApiQuery({ name: 'dateFrom', required: false, example: '2026-06-20T00:00:00Z' })
  @ApiQuery({ name: 'dateTo', required: false, example: '2026-06-23T23:59:59Z' })
  async getEventsBySeverity(@Query() query: Record<string, string>) {
    return this.analyticsService.getEventsBySeverity(this.parseFilters(query));
  }

  @Get('incidents-trend')
  @ApiOperation({ summary: 'Incidents created per day (last N days)' })
  @ApiQuery({ name: 'days', required: false, description: 'Number of days (default 7)', example: 7 })
  @ApiQuery({ name: 'applicationId', required: false, example: 'app-uuid-123' })
  @ApiQuery({ name: 'severityId', required: false, example: 4 })
  async getIncidentsTrend(
    @Query('days') days?: string,
    @Query() query?: Record<string, string>,
  ) {
    return this.analyticsService.getIncidentsTrend(
      days ? Number(days) : 7,
      this.parseFilters(query),
    );
  }

  private parseFilters(query?: Record<string, string>): AnalyticsFilters {
    if (!query) return {};
    return {
      applicationId: query.applicationId,
      severityId: query.severityId ? Number(query.severityId) : undefined,
      statusCode: query.statusCode,
      dateFrom: query.dateFrom ? new Date(query.dateFrom) : undefined,
      dateTo: query.dateTo ? new Date(query.dateTo) : undefined,
    };
  }
}
