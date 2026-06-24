import { CACHE_MANAGER } from '@nestjs/cache-manager';
import {
  Injectable,
  Logger,
  OnModuleInit,
  OnModuleDestroy,
} from '@nestjs/common';
import { ModuleRef } from '@nestjs/core';
import type { Cache } from 'cache-manager';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private logger = new Logger('RedisService');
  private cacheManager: Cache;

  constructor(private moduleRef: ModuleRef) {}

  async onModuleInit() {
    try {
      this.cacheManager = this.moduleRef.get(CACHE_MANAGER, { strict: false });
      if (!this.cacheManager) {
        this.logger.warn('⚠️ CacheManager not available');
        return;
      }
      await this.set('__health_check__', 'ok', 5);
      const value = await this.get('__health_check__');
      if (value === 'ok') {
        this.logger.log('✅ Connected to Redis');
      }
    } catch (error) {
      this.logger.error(
        `❌ Failed to connect to Redis: ${error.message}`,
        'RedisService',
      );
    }
  }

  async onModuleDestroy() {
    try {
      await this.clear();
      this.logger.log('❌ Disconnected from Redis');
    } catch (error) {
      this.logger.warn(
        `Warning while disconnecting from Redis: ${error.message}`,
        'RedisService',
      );
    }
  }

  /**
   * Get a value from cache by key
   * @param key Cache key
   * @returns Cached value or undefined
   */
  async get<T = any>(key: string): Promise<T | undefined> {
    try {
      this.logger.debug(`Getting key: ${key}`, 'RedisService');
      return await this.cacheManager.get<T>(key);
    } catch (error) {
      this.logger.error(
        `Error getting key ${key}: ${error.message}`,
        'RedisService',
      );
      throw error;
    }
  }

  /**
   * Set a value in cache
   * @param key Cache key
   * @param value Value to cache
   * @param ttl Time to live in seconds (optional)
   */
  async set<T = any>(key: string, value: T, ttl?: number): Promise<void> {
    try {
      this.logger.debug(
        `Setting key: ${key}${ttl ? ` with TTL: ${ttl}s` : ''}`,
        'RedisService',
      );
      const ttlMs = ttl ? ttl * 1000 : undefined;
      await this.cacheManager.set(key, value, ttlMs);
    } catch (error) {
      this.logger.error(
        `Error setting key ${key}: ${error.message}`,
        'RedisService',
      );
      throw error;
    }
  }

  /**
   * Delete a key from cache
   * @param key Cache key to delete
   */
  async del(key: string): Promise<void> {
    try {
      this.logger.debug(`Deleting key: ${key}`, 'RedisService');
      await this.cacheManager.del(key);
    } catch (error) {
      this.logger.error(
        `Error deleting key ${key}: ${error.message}`,
        'RedisService',
      );
      throw error;
    }
  }

  /**
   * Clear all keys from cache
   */
  async clear(): Promise<void> {
    try {
      this.logger.debug('Clearing all cache keys', 'RedisService');
      await this.cacheManager.reset();
    } catch (error) {
      this.logger.error(
        `Error clearing cache: ${error.message}`,
        'RedisService',
      );
      throw error;
    }
  }
}
