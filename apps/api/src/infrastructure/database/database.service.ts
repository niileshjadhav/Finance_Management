import { Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";

@Injectable()
export class DatabaseService {
    constructor(private readonly dataSource: DataSource) {}

    getDataSource(): DataSource {
        return this.dataSource;
    }

    async isConnected(): Promise<boolean> {
        return this.dataSource.isInitialized;
    }

    async query<T = unknown>(query: string, params?: unknown[]): Promise<T[]> {
        return this.dataSource.query(query, params);
    }
}