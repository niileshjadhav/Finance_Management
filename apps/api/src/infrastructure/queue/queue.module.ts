import { Module } from "@nestjs/common";
import { BullModule } from "@nestjs/bullmq";
import { getBullConfig } from "./queue.config";
import { QueueService } from "./queue.service";
import { ConfigService } from "@nestjs/config/dist/config.service";

@Module({
  imports: [
    BullModule.forRootAsync({
      inject: [ConfigService],
      useFactory: getBullConfig,
    }),

    BullModule.registerQueue(
      {name: 'email'},
      {name: 'notification'},
      { name: 'ai' },
      { name: 'audit' },
      { name: 'csv-import' },
      { name: 'csv-export' },
      { name: 'recurring-transaction' },
    ),
  ],
  providers: [QueueService],
  exports: [BullModule, QueueService],
})
export class QueueModule {}