import appConfig from "./app.config";
import bullmqConfig from "./bullmq.config";
import databaseConfig from "./database.config";
import jwtConfig from "./jwt.config";
import redisConfig from "./redis.config";

export const configurations = [
    appConfig,
    databaseConfig,
    redisConfig,
    jwtConfig,
    bullmqConfig
]

export {
    appConfig,
    databaseConfig,
    redisConfig,
    jwtConfig,
    bullmqConfig
}