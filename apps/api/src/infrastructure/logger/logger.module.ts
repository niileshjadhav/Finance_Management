import { Module } from "@nestjs/common";
import { LOGGER } from "./logger.constants";
import { ConfigService } from "@nestjs/config/dist/config.service";
import { LoggerService } from "./logger.service";

@Module({
    providers: [
        {
            provide: LOGGER,
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => {
                const { createLogger, format, transports } = require("winston");
                return createLogger({
                    level: configService.get<string>('APP_ENV') === 'development' ? 'debug' : 'info',
                    format: format.combine(
                        format.timestamp(),
                        format.json()
                    ),
                    transports: [new transports.Console()],
                });
            },
        },
        LoggerService,
    ],
    exports: [LOGGER, LoggerService],
})
export class LoggerModule {}