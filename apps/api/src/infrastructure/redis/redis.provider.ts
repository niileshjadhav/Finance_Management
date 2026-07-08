import { REDIS_CLIENT } from "./redis.constants";
import { ConfigService } from "@nestjs/config";
import Redis from "ioredis";

export const RedisProvider = {
    provide: REDIS_CLIENT,
    inject: [ConfigService],
    useFactory: (configService: ConfigService) => {
        return new Redis({
            host: configService.getOrThrow<string>("REDIS_HOST"),
            port: configService.getOrThrow<number>("REDIS_PORT"),
            lazyConnect: true,
            maxRetriesPerRequest: null,
            enableReadyCheck: true,
        })
    }
}