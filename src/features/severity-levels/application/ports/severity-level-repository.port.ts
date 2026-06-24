import { SeverityLevel } from '../../domain/entities/severity-level.entity';

export abstract class ISeverityLevelRepository {
  abstract findById(id: number): Promise<SeverityLevel | null>;
  abstract findAll(): Promise<SeverityLevel[]>;
}
