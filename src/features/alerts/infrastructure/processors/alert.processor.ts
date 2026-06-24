import { Processor, Process } from '@nestjs/bull';
import type { Job } from 'bull';
import { Injectable, Logger } from '@nestjs/common';
import { AlertApplicationService } from '../../application/services/alert-application.service';
import { DashboardNotifierService } from '../../../../shared/services/dashboard-notifier.service';

export interface AlertJobData {
  eventId: string;
  severityId: number;
  applicationId: string;
}

@Injectable()
@Processor('alerts')
export class AlertsProcessor {
  private readonly logger = new Logger(AlertsProcessor.name);

  constructor(
    private readonly alertApplicationService: AlertApplicationService,
    private readonly notifier: DashboardNotifierService,
  ) {}

  @Process('evaluate')
  async evaluateAlert(job: Job<AlertJobData>) {
    this.logger.log(`Processing alert job ${job.id} for event ${job.data.eventId}`);
    try {
      const alert = await this.alertApplicationService.create({
        severityId: job.data.severityId,
        statusId: 1,
        applicationId: job.data.applicationId,
        sourceEventId: job.data.eventId,
      });
      this.notifier.emit('alert:created', alert);
      this.logger.log(`Alert created for event ${job.data.eventId}`);
    } catch (error) {
      this.logger.error(
        `Alert creation failed for event ${job.data.eventId}: ${error.message}`,
        error.stack,
      );
      throw error;
    }
  }
}
