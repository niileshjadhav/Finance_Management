import { DataSource } from "typeorm";

export default new DataSource({
    type: "postgres",
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || "5437", 10),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    synchronize: false,
    logging: process.env.APP_ENV === "development" ? true : false,
    entities: ["src/**/*.entity.ts"],
    migrations: ["dist/database/migrations/**/*.js"],
});