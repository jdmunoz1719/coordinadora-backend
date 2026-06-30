import { Injectable } from '@nestjs/common';
import { ICachePort } from 'src/core/application/ports/cache.port';
import { PrismaService } from 'src/core/infrastructure/database/postgres/services/prisma.service';
import { SeverityLevelListItemDto } from 'src/features/severity-levels/application/ports/dtos/severity-level-list-item.dto';
import { ApplicationException } from 'src/shared/exceptions/application.exception';
import { ISeverityLevelProviderPort } from '../../application/ports/providers/severity-level-provider.port';

const SEVERITY_CACHE_KEY = 'master:severity-levels';

@Injectable()
export class SeverityLevelProviderRepository implements ISeverityLevelProviderPort {
  constructor(
    private readonly cache: ICachePort,
    private readonly prisma: PrismaService,
  ) {}

  async isAlertable(severityId: number): Promise<boolean> {
    const cached =
      await this.cache.get<SeverityLevelListItemDto[]>(SEVERITY_CACHE_KEY);
    if (cached) {
      const found = cached.find((s) => s.id === severityId);
      if (found !== undefined) return found.isAlertable;
    }

    const severity = await this.prisma.severityLevel.findUnique({
      where: { id: severityId },
      select: { isAlertable: true },
    });
    if (!severity) {
      throw new ApplicationException(
        'SEVERITY_NOT_FOUND',
        `Severity level ${severityId} not found`,
      );
    }
    return severity.isAlertable;
  }
}
