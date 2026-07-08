import { ConfigService, registerAs } from "@nestjs/config"

export default registerAs('database', () => ({
  host: new ConfigService().get<string>('DATABASE_HOST', 'localhost'),
  port: parseInt(new ConfigService().get<string>('DATABASE_PORT', '5437'), 10),
  username: new ConfigService().get<string>('DATABASE_USER', 'postgres'),
  password: new ConfigService().get<string>('DATABASE_PASSWORD', 'root'),
  database: new ConfigService().get<string>('DATABASE_NAME', 'finance_platform'),
}));