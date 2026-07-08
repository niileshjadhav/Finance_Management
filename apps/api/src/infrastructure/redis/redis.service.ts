import { Inject, Injectable, OnModuleInit } from "@nestjs/common";
import { REDIS_CLIENT } from "./redis.constants";
import type Redis from "ioredis";


@Injectable()
export class RedisClientService implements OnModuleInit {
    constructor(
        @Inject(REDIS_CLIENT) private readonly redis: Redis
    ) {}

    async onModuleInit() {
       await this.redis.connect();
    }

    getClient(): Redis {
        return this.redis;
    }

    async ping(): Promise<string> {
        console.log("RedisService ping...");
        return this.redis.ping();
    }
}