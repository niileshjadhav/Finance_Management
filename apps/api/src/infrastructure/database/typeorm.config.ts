import { TypeOrmModuleAsyncOptions } from "@nestjs/typeorm";
import { ConfigService } from "@nestjs/config";
import { SnakeNamingStrategy } from "./naming-strategy";

export const typeOrmConfig: TypeOrmModuleAsyncOptions = {
    inject: [ConfigService],
    useFactory: async (configService: ConfigService) => ({
        type: configService.getOrThrow<any>('config.database.type'),
        host: configService.getOrThrow<string>('config.database.host'),
        port: configService.getOrThrow<number>('config.database.port'),
        username: configService.getOrThrow<string>('config.database.username'),
        password: configService.getOrThrow<string>('config.database.password'),
        database: configService.getOrThrow<string>('config.database.database'),
        autoLoadEntities: true,
        synchronize: false,
        logging: configService.get<string>('config.app.nodeEnv') === 'development' ? true : false,
        namingStrategy: new SnakeNamingStrategy(),
        migrationsRun: false,
        migrationsTableName: "migrations",
        migrations: ["dist/database/migrations/*.js"],
        ssl: configService.get<string>('config.app.nodeEnv') === 'production' ? { rejectUnauthorized: false } : false,
    }),
};