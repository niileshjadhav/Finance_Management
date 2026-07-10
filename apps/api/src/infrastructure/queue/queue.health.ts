import { Injectable } from '@nestjs/common';
import { QueueService } from './queue.service';

@Injectable()
export class QueueHealth {
  constructor(
    private readonly queueService: QueueService,
  ) {}

  async check(): Promise<boolean> {
    try {
      return true;
    } catch {
      return false;
    }
  }
}