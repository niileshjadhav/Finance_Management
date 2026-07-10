import {
  Inject,
  Injectable,
  OnModuleDestroy,
} from '@nestjs/common';

import Redis from 'ioredis';
import { REDIS_CLIENT } from './redis.constants';

@Injectable()
export class RedisService implements OnModuleDestroy {
  constructor(
    @Inject(REDIS_CLIENT)
    private readonly redis: Redis,
  ) {}

  get client(): Redis {
    return this.redis;
  }

  async get(key: string) {
    return this.redis.get(key);
  }

  async getJson<T>(key: string): Promise<T | null> {
    const value = await this.redis.get(key);

    if (!value) return null;

    return JSON.parse(value) as T;
  }

  async set(
    key: string,
    value: string,
    ttl?: number,
  ) {
    if (ttl) {
      return this.redis.set(key, value, 'EX', ttl);
    }

    return this.redis.set(key, value);
  }

  async setJson(
    key: string,
    value: unknown,
    ttl?: number,
  ) {
    return this.set(key, JSON.stringify(value), ttl);
  }

  async del(key: string) {
    return this.redis.del(key);
  }

  async exists(key: string) {
    return (await this.redis.exists(key)) === 1;
  }

  async ttl(key: string) {
    return this.redis.ttl(key);
  }

  async flush() {
    return this.redis.flushdb();
  }

  async onModuleDestroy() {
    await this.redis.quit();
  }
}