import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/infrastructure/database/postgres/services/prisma.service';
import { IApplicationRepository } from '../../application/ports/application-repository.port';
import { ApplicationListItemDto } from '../../application/ports/dtos/application-list-item.dto';
import { ApplicationEntity } from '../../domain/entities/application.entity';
import { ApplicationId } from '../../domain/value-objects/application-id.vo';

@Injectable()
export class ApplicationPrismaRepository implements IApplicationRepository {
  constructor(private prisma: PrismaService) {}

  async findById(id: string): Promise<ApplicationEntity | null> {
    const raw = await this.prisma.application.findUnique({ where: { id } });
    return raw ? this.mapToEntity(raw) : null;
  }

  async findAll(): Promise<ApplicationListItemDto[]> {
    const applications = await this.prisma.application.findMany({
      where: { isActive: true },
    });
    return applications.map(
      (application) =>
        ({
          name: application.name,
          code: application.code,
          id: application.id,
        }) as ApplicationListItemDto,
    );
  }

  async existsById(id: string): Promise<boolean> {
    const count = await this.prisma.application.count({
      where: { id, isActive: true },
    });
    return !!count;
  }

  private mapToEntity(raw: any): ApplicationEntity {
    return new ApplicationEntity({
      id: new ApplicationId(raw.id),
      name: raw.name,
      code: raw.code,
      isActive: raw.isActive,
      description: raw.description || undefined,
    });
  }
}
