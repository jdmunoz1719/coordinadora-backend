import { Global, Module } from '@nestjs/common';
import { PrismaModule } from '../../infrastructure/database/postgres/prisma.module';
import { IUserRepository } from './application/ports/user-repository.port';
import { UserRepository } from './infrastructure/persistence/user.repository';

@Global()
@Module({
  imports: [PrismaModule],
  providers: [{ provide: IUserRepository, useClass: UserRepository }],
  exports: [IUserRepository],
})
export class UsersModule {}
