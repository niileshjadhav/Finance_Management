import { ConfigService, registerAs } from "@nestjs/config"

export default registerAs('bullmq', () => ({
  host: new ConfigService().get<string>('REDIS_HOST', 'localhost'),
  port: parseInt(new ConfigService().get<string>('REDIS_PORT', '6379'), 10),
}));