import { DataSource } from "typeorm";
import { SnakeNamingStrategy } from "../infrastructure/database";


export default new DataSource({
    type: process.env.DATABASE_TYPE as any,
    host: process.env.DATABASE_HOST,
    port: parseInt(process.env.DATABASE_PORT || "5437", 10),
    username: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE_NAME,
    synchronize: false,
    logging: process.env.APP_ENV === "development" ? true : false,
    namingStrategy: new SnakeNamingStrategy(),
    entities: ["src/**/*.entity.ts"],
    migrations: ["dist/database/migrations/**/*.js"],
});