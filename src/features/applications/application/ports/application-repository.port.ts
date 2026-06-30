import { ApplicationEntity } from '../../domain/entities/application.entity';
import { ApplicationListItemDto } from './dtos/application-list-item.dto';

export abstract class IApplicationRepository {
  abstract findById(id: string): Promise<ApplicationEntity | null>;

  abstract findAll(): Promise<ApplicationListItemDto[]>;

  abstract existsById(id: string): Promise<boolean>;
}
