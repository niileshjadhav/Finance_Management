import { Inject, Module } from "@nestjs/common";
import { LoggerService } from "./infrastructure/logger/logger.service";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { QueueModule } from "./infrastructure/queue/queue.module";
import { DatabaseModule } from "./infrastructure/database/database.module";
import { RedisModule } from "./infrastructure/redis/redis.module";
import { LoggerModule } from "./infrastructure/logger/logger.module";
import { LOGGER } from "./infrastructure/logger/logger.constants";
import { configurations, validationSchema } from "./config";

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
            cache: true,
            expandVariables: true,
            load: [configurations],
            validationSchema: validationSchema
        }),
        DatabaseModule,
        RedisModule,
        QueueModule,
        LoggerModule
    ],
})
export class AppModule {
    constructor(
        @Inject(LOGGER) private readonly logger: LoggerService,
        @Inject(ConfigService) private readonly configService: ConfigService
    ) {
        this.logger.info("Application Started on port: " + (configService.get<number>('PORT') ?? 3002));
    }
}