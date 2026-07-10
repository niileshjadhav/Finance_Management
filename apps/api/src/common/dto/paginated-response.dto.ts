export class PaginatedResponseDto<T> {
    success!: boolean;

    message!: string;

    data!: T[];

    page!: number;

    limit!: number;

    total!: number;

    totalPages!: number;

    timestamp!: string;
}