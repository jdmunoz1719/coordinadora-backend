import { Application } from '../../domain/entities/application.entity';

export abstract class IApplicationRepository {
  abstract findById(id: string): Promise<Application | null>;

  abstract findAll(): Promise<Application[]>;

  abstract existsById(id: string): Promise<boolean>;
}
