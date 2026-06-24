import { AlertStatus } from '../../domain/entities/alert-status.entity';

export abstract class IAlertStatusRepository {
  abstract findById(id: number): Promise<AlertStatus | null>;
  abstract findAll(): Promise<AlertStatus[]>;
}
