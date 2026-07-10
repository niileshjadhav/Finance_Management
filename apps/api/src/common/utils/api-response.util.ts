export class ApiResponse {
    static success<T>(
        data: T,
        message: string = 'Success',
        statusCode: number = 200
    ) {
        return {
            success: true,
            data,
            message,
            statusCode,
            timestamp: new Date().toISOString(),
        };
    }

    static created<T>(
        data: T,
        message: string = 'Resource created successfully'
    ) {
        return {
            success: true,
            data,
            message,
            statusCode: 201,
            timestamp: new Date().toISOString(),
        };
    }
}