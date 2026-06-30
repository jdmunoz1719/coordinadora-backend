import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, RedisClientType } from 'redis';
import { ICachePort } from 'src/core/application/ports/cache.port';

@Injectable()
export class RedisService extends ICachePort implements OnModuleInit, OnModuleDestroy {
  private client: RedisClientType;
  private readonly logger = new Logger('RedisService');

  constructor(private readonly configService: ConfigService) {
    super();
    const host = this.configService.get<string>('REDIS_HOST', 'localhost');
    const port = this.configService.get<number>('REDIS_PORT', 6379);
    const password = this.configService.get<string>('REDIS_PASSWORD');
    const db = this.configService.get<number>('REDIS_DB', 0);

    this.client = createClient({
      socket: { host, port },
      ...(password && { password }),
      database: db,
    }) as RedisClientType;

    this.client.on('error', (err) =>
      this.logger.error(`Redis client error: ${err.message}`),
    );
  }

  async onModuleInit() {
    try {
      await this.client.connect();
      await this.client.set('__health_check__', 'ok', { EX: 5 });
      const value = await this.client.get('__health_check__');
      if (value === 'ok') {
        this.logger.log('✅ Connected to Redis');
      }
    } catch (error) {
      this.logger.error(`❌ Failed to connect to Redis: ${error.message}`);
    }
  }

  async onModuleDestroy() {
    try {
      await this.client.quit();
      this.logger.log('❌ Disconnected from Redis');
    } catch (error) {
      this.logger.warn(
        `Warning while disconnecting from Redis: ${error.message}`,
      );
    }
  }

  async get<T = any>(key: string): Promise<T | undefined> {
    try {
      this.logger.debug(`Getting key: ${key}`);
      const value = await this.client.get(key);
      return value ? (JSON.parse(value) as T) : undefined;
    } catch (error) {
      this.logger.error(`Error getting key ${key}: ${error.message}`);
      throw error;
    }
  }

  async set<T = any>(key: string, value: T, ttl?: number): Promise<void> {
    try {
      this.logger.debug(
        `Setting key: ${key}${ttl ? ` with TTL: ${ttl}s` : ''}`,
      );
      const options = ttl ? { EX: ttl } : { EX: 300 };
      await this.client.set(key, JSON.stringify(value), options);
    } catch (error) {
      this.logger.error(`Error setting key ${key}: ${error.message}`);
      throw error;
    }
  }

  async delete(key: string): Promise<void> {
    try {
      this.logger.debug(`Deleting key: ${key}`);
      await this.client.del(key);
    } catch (error) {
      this.logger.error(`Error deleting key ${key}: ${error.message}`);
      throw error;
    }
  }

  async clear(): Promise<void> {
    try {
      this.logger.debug('Clearing all cache keys');
      await this.client.flushDb();
    } catch (error) {
      this.logger.error(`Error clearing cache: ${error.message}`);
      throw error;
    }
  }
}
