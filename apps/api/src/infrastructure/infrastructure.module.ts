import { Global, Module } from "@nestjs/common";
import { DatabaseModule } from "./database/database.module";
import { RedisModule } from "./redis/redis.module";
import { QueueModule } from "./queue/queue.module";
import { LoggerModule } from "./logger/logger.module";

@Global()
@Module({
    imports: [
        DatabaseModule,
        RedisModule,
        QueueModule,
        LoggerModule
    ],
    exports: [
        DatabaseModule,
        RedisModule,
        QueueModule,
        LoggerModule
    ]
})
export class InfrastructureModule {}