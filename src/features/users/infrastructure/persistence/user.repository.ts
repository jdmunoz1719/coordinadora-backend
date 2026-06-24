import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../infrastructure/database/postgres/services/prisma.service';
import { IUserRepository } from '../../application/ports/user-repository.port';
import { User } from '../../domain/entities/user.entity';

@Injectable()
export class UserRepository implements IUserRepository {
  constructor(private prisma: PrismaService) {}

  async findById(id: string): Promise<User | null> {
    const raw = await this.prisma.user.findUnique({ where: { id } });
    return raw
      ? new User({
          isActive: raw.isActive,
          email: raw.email,
          name: raw.name,
          id: raw.id,
        })
      : null;
  }
}
