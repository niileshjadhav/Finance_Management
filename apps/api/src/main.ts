import { AppModule } from './app.module';
import { VersioningType } from '@nestjs/common/enums/version-type.enum';
import { LoggerService } from './infrastructure/logger/logger.service';
import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import helmet from 'helmet';
import compression from 'compression';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppValidationPipe } from './common/pipes/validation.pipe';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';
import { loggers } from 'winston';


async function bootstrap(): Promise<void> {
    const app = await NestFactory.create(AppModule, {
        bufferLogs: true,
    });

    const configService = app.get(ConfigService);

    // Winston Logger
    const logger = app.get(LoggerService);

    // Security
    app.use(helmet());
    app.use(compression());

    app.enableCors({
        origin: configService.get<string>('CORS_ORIGIN')?.split(',') ?? '*',
        credentials: true,
    });

    // API Versioning
    app.enableVersioning({
        type: VersioningType.URI,
        defaultVersion: '1',
    });

    // Global Prefix
    app.setGlobalPrefix(configService.get<string>('API_PREFIX') ?? 'api');

    app.useGlobalPipes(AppValidationPipe);
    app.useGlobalFilters(new GlobalExceptionFilter());
    app.useGlobalInterceptors(new ResponseInterceptor());

    const swaggerConfig = new DocumentBuilder()
        .setTitle(configService.get<string>('SWAGGER_TITLE') ?? 'Finance Manager API')
        .setDescription(configService.get<string>('SWAGGER_DESCRIPTION') ?? 'AI Powered Finance Management Platform')
        .setVersion(configService.get<string>('SWAGGER_VERSION') ?? '1.0')
        .addBearerAuth()
        .build();

    const document = SwaggerModule.createDocument(app, swaggerConfig);

    SwaggerModule.setup('docs', app, document, {
        swaggerOptions: {
            persistAuthorization: true,
        },
    });

    const port = configService.get<number>('PORT') ?? 3002;

    await app.listen(port);
}

void bootstrap();