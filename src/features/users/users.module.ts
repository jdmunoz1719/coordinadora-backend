import { Global, Module } from '@nestjs/common';
import { PrismaModule } from '../../core/infrastructure/database/postgres/prisma.module';
import { IUserRepository } from './application/ports/user-repository.port';
import { UserPrismaRepository } from './infrastructure/repositories/user-prisma.repository';

@Global()
@Module({
  imports: [PrismaModule],
  providers: [{ provide: IUserRepository, useClass: UserPrismaRepository }],
  exports: [IUserRepository],
})
export class UsersModule {}
