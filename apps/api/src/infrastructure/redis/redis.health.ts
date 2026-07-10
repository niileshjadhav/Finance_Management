import { Injectable } from '@nestjs/common';
import { RedisService } from './redis.service';

@Injectable()
export class RedisHealth {
  constructor(
    private readonly redisService: RedisService,
  ) {}

  async check(): Promise<boolean> {
    try {
      return (
        (await this.redisService.client.ping()) === 'PONG'
      );
    } catch {
      return false;
    }
  }
}