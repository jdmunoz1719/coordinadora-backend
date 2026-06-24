import { Module } from '@nestjs/common';
import { PrismaService } from './services/prisma.service';

/**
 * PrismaModule: Proporciona acceso a PostgreSQL mediante Prisma
 * 
 * Este módulo es global y exporta PrismaService para que todos los
 * módulos de la aplicación puedan usarlo sin necesidad de importarlo
 * explícitamente.
 */
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
