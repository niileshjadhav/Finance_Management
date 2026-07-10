export class ErrorResponseDto {
    success!: false;

    message!: string;

    errors?: unknown;

    timestamp!: string;

    path!: string;
}