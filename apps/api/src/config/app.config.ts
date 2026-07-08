import { registerAs } from "@nestjs/config";

export default registerAs("app", () => ({
    name: 'Finance Platform',
    port: parseInt(process.env.PORT ?? "3000", 10),
    host: process.env.HOST || "localhost",
    env: process.env.NODE_ENV || "development",

    apiPrefix: process.env.API_PREFIX || "api",

    cors: {
        origin: process.env.CORS_ORIGIN?.split(',') ?? [
            'http://localhost:3003',
        ],
        methods: process.env.CORS_METHODS || "GET,HEAD,PUT,PATCH,POST,DELETE",
        credentials: process.env.CORS_CREDENTIALS === "true" || true,
    },
}));