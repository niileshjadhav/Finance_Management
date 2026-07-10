import { Global, Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { typeOrmConfig } from "./typeorm.config";
import { DatabaseService } from "./database.service";

@Global()
@Module({
  imports: [
    TypeOrmModule.forRootAsync(typeOrmConfig),
  ],
  providers: [DatabaseService],
  exports: [TypeOrmModule, DatabaseService],
})
export class DatabaseModule {}