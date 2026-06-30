import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/infrastructure/database/postgres/services/prisma.service';
import { IUserRepository } from '../../application/ports/user-repository.port';

@Injectable()
export class UserPrismaRepository implements IUserRepository {
  constructor(private prisma: PrismaService) {}

  async existsById(id: string): Promise<boolean> {
    const count = await this.prisma.user.count({
      where: { id, isActive: true },
    });
    return !!count;
  }
}
