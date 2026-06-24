import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../infrastructure/database/postgres/services/prisma.service';
import { IApplicationRepository } from '../../application/ports/application-repository.port';
import { Application } from '../../domain/entities/application.entity';
import { ApplicationId } from '../../domain/value-objects/application-id.vo';

@Injectable()
export class ApplicationRepository implements IApplicationRepository {
  constructor(private prisma: PrismaService) {}

  async findById(id: string): Promise<Application | null> {
    const raw = await this.prisma.application.findUnique({ where: { id } });
    return raw ? this.mapToEntity(raw) : null;
  }

  async findAll(): Promise<Application[]> {
    const items = await this.prisma.application.findMany({
      where: { isActive: true },
    });
    return items.map((raw) => this.mapToEntity(raw));
  }

  async existsById(id: string): Promise<boolean> {
    const count = await this.prisma.application.count({
      where: { id, isActive: true },
    });
    return count > 0;
  }

  private mapToEntity(raw: any): Application {
    return new Application({
      id: new ApplicationId(raw.id),
      name: raw.name,
      code: raw.code,
      isActive: raw.isActive,
      description: raw.description || undefined,
    });
  }
}
