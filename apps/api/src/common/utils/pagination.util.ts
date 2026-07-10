export interface PaginationOptions {
  page: number;
  limit: number;
  total?: number;
  totalPages?: number;
  sortBy?: string;
  sortOrder?: 'ASC' | 'DESC';
}

export const getPagination = (options: PaginationOptions) => ({
  page: options.page,
  limit: options.limit,
  total: options.total ?? 0,
  totalPages: Math.ceil((options.total ?? 0) / options.limit) ?? 0,
  sortBy: options.sortBy ?? 'createdAt',
  sortOrder: options.sortOrder ?? 'DESC',
});