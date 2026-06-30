import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/infrastructure/database/postgres/services/prisma.service';
import { ApplicationException } from 'src/shared/exceptions/application.exception';
import {
  IApplicationProviderPort
} from '../../application/ports/providers/application-provider.port';

@Injectable()
export class ApplicationProviderRepository implements IApplicationProviderPort {
  constructor(private readonly prisma: PrismaService) {}

  async validate(applicationId: string): Promise<void> {
    const exists = await this.prisma.application.findUnique({
      where: { id: applicationId },
      select: { id: true },
    });
    if (!exists) {
      throw new ApplicationException(
        'APPLICATION_NOT_FOUND',
        `Application ${applicationId} not found`,
      );
    }
  }
}
