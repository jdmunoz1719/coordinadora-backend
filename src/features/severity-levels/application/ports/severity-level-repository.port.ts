import { SeverityLevelEntity } from '../../domain/entities/severity-level.entity';

export abstract class ISeverityLevelRepository {
  abstract findById(id: number): Promise<SeverityLevelEntity | null>;
  abstract findAll(): Promise<SeverityLevelEntity[]>;
}
