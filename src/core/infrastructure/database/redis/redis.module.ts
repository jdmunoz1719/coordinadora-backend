import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ICachePort } from 'src/core/application/ports/cache.port';
import { RedisService } from './services/redis.service';

@Module({
  imports: [ConfigModule],
  providers: [
    RedisService,
    { provide: ICachePort, useExisting: RedisService },
  ],
  exports: [ICachePort],
})
export class RedisModule {}
