import { Alert } from '../../domain/entities/alert.entity';

export interface AlertFilters {
  statusId?: number;
  severity?: number;
  severityId?: number;
  applicationId?: string;
  eventTypeId?: number;
  dateFrom?: Date;
  dateTo?: Date;
}

export interface AlertPagination {
  page: number;
  limit: number;
  filters?: AlertFilters;
}

export abstract class IAlertRepository {
  abstract create(alert: Alert): Promise<void>;
  abstract findAll(
    pagination: AlertPagination,
  ): Promise<{ items: Alert[]; total: number }>;
}
