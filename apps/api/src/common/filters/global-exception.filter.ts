import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from "@nestjs/common";
import { Request, Response } from "express";

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
    catch(exception: unknown, host: ArgumentsHost): void {
        const ctx = host.switchToHttp();

        const request = ctx.getRequest<Request>();

        const response = ctx.getResponse<Response>();

        let status = HttpStatus.INTERNAL_SERVER_ERROR;

        let message = "Internal server error";

        let errors: unknown;

        if (exception instanceof HttpException) {
            status = exception.getStatus();
            const responseBody = exception.getResponse();

            if (typeof responseBody === "object" && responseBody !== null) {
                const { message: responseMessage, errors: responseErrors } = responseBody as {
                    message?: string;
                    errors?: unknown;
                };
                if (responseMessage) {
                    message = responseMessage;
                }
                if (responseErrors) {
                    errors = responseErrors;
                }
            }
        }

        response.status(status).json({
            statusCode: status,
            message,
            errors,
            timestamp: new Date().toISOString(),
            path: request.originalUrl,
        });
    }
}