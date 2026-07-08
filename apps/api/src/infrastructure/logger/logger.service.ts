import { Inject, Injectable } from "@nestjs/common";
import { LOGGER } from "./logger.constants";
import { Logger } from "winston";

@Injectable()
export class LoggerService {
    constructor(
        @Inject(LOGGER)
        private readonly logger: Logger
    ) {}

    info(message: string, data?: unknown) {
        this.logger.info({ message, data });
    }

    error(message: string, data?: unknown) {
        this.logger.error({ message, data });
    }

    warn(message: string, data?: unknown) {
        this.logger.warn({ message, data });
    }

    debug(message: string, data?: unknown) {
        this.logger.debug({ message, data });
    }
}