import { Module } from "@nestjs/common";
import { LoggerService } from "./infrastructure/logger/logger.service";
import { ConfigModule } from "@nestjs/config";
import { envValidationSchema } from "./config/env.validation";
import { QueueModule } from "./infrastructure/queue/queue.module";
import { DatabaseModule } from "./infrastructure/database/database.module";
import { RedisModule } from "./infrastructure/redis/redis.module";
import { LoggerModule } from "./infrastructure/logger/logger.module";
import { configurations } from "./config";
@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
            cache: true,
            expandVariables: true,
            load: configurations,
            validationSchema: envValidationSchema
        }),
        DatabaseModule,
        RedisModule,
        QueueModule,
        LoggerModule
    ],
})
export class AppModule {
    constructor(
        private readonly logger : LoggerService
    ) {
        this.logger.info("Application Started...");
    }
}