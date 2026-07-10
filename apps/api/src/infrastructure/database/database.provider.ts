import { Provider } from "@nestjs/common";
import { DataSource } from "typeorm";

export const DatabaseProvider: Provider = {
    provide: DataSource,
    useFactory: async (dataSource: DataSource) => {
        return dataSource;
    },
    inject: [DataSource],
};