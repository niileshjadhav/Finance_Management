import { Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";

@Injectable()
export class DatabaseHealth {
    constructor(private readonly dataSource: DataSource) {}

    async check(): Promise<boolean> {
        try {
            await this.dataSource.query("SELECT 1");
            return true;
        } catch (error) {
            console.error("Database health check failed:", error);
            return false;
        }
    }
}   