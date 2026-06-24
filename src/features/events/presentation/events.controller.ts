import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { PaginationQueryDto } from 'src/common/dtos/pagination-query.dto';
import { CreateEventDto } from '../application/dtos/create-event.dto';
import { EventApplicationService } from '../application/services/event.application.service';

@Controller('events')
@ApiTags('Eventos')
export class EventsController {
  constructor(private eventApplicationService: EventApplicationService) {}

  @Get()
  @ApiOperation({ summary: 'List all events with filters' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  async findAll(@Query() filter: PaginationQueryDto) {
    return this.eventApplicationService.list(filter);
  }

  @Post()
  @ApiOperation({ summary: 'Create new event' })
  async create(@Body() dto: CreateEventDto) {
    return this.eventApplicationService.create(dto);
  }
}
