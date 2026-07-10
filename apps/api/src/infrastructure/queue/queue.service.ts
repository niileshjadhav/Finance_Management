import { InjectQueue } from "@nestjs/bullmq";
import { Injectable } from "@nestjs/common";
import type { Queue } from "bullmq";

@Injectable()
export class QueueService {
  constructor(
    @InjectQueue('email') private readonly emailQueue:Queue,

    @InjectQueue('notification') private readonly notificationQueue:Queue,

    @InjectQueue('ai') private readonly aiQueue:Queue,

    @InjectQueue('audit') private readonly auditQueue:Queue,

    @InjectQueue('csv-import') private readonly csvImportQueue:Queue,

    @InjectQueue('csv-export') private readonly csvExportQueue:Queue,

    @InjectQueue('recurring-transaction') private readonly recurringTransactionQueue:Queue,
  ) {}

  addEmailJob(job: string, data: unknown) {
    return this.emailQueue.add(job, data);
  }

  addNotificationJob(job: string, data: unknown) {
    return this.notificationQueue.add(job, data);
  }

  addAIJob(job: string, data: unknown) {
    return this.aiQueue.add(job, data);
  }

  addAuditJob(job: string, data: unknown) {
    return this.auditQueue.add(job, data);
  }

  addCSVImportJob(job: string, data: unknown) {
    return this.csvImportQueue.add(job, data);
  }

  addCSVExportJob(job: string, data: unknown) {
    return this.csvExportQueue.add(job, data);
  }

  addRecurringTransactionJob(job: string, data: unknown) {
    return this.recurringTransactionQueue.add(job, data);
  }
}