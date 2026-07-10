import { Global, Module } from "@nestjs/common";
import { RedisService } from "./redis.service";
import { RedisHealth } from "./redis.health";
import { RedisProvider } from "./redis.provider";

@Global()
@Module({
  providers: [
    RedisProvider,
    RedisService,
    RedisHealth
  ],
  exports: [
    RedisService,
    RedisHealth
  ],
})
export class RedisModule {}