import { Injectable } from '@nestjs/common';
import { Alert } from '../../domain/entities/alert.entity';
import { AlertFilters, AlertPagination, IAlertRepository } from '../ports/alert-repository.port';
import { AlertResponseDto } from '../dtos/alert-response.dto';

@Injectable()
export class ListAlertsUseCase {
  constructor(private alertRepository: IAlertRepository) {}

  async execute(
    pagination: { page: number; limit: number },
    filters?: AlertFilters,
  ): Promise<{ items: AlertResponseDto[]; total: number }> {
    const query: AlertPagination = { ...pagination, filters };
    const result = await this.alertRepository.findAll(query);
    return {
      items: result.items.map((a) => this.toResponse(a)),
      total: result.total,
    };
  }

  private toResponse(alert: Alert): AlertResponseDto {
    const props = alert.toPrimitives();
    return {
      id: props.id.value,
      severityId: props.severityId,
      statusId: props.statusId,
      applicationId: props.applicationId,
      sourceEventId: props.sourceEventId,
      createdAt: props.createdAt.toISOString(),
    };
  }
}
