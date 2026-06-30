import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { Job } from 'bullmq';
import { DashboardNotifierService } from 'src/shared/services/dashboard-notifier.service';
import { CreateAlertUseCase } from './../../application/use-cases/create-alert.use-case';

interface AlertJobData {
  eventId: string;
  severityId: number;
  applicationId: string;
}

@Processor('alerts')
export class AlertsProcessor extends WorkerHost {
  private readonly logger = new Logger(AlertsProcessor.name);

  constructor(
    private readonly createAlertUseCase: CreateAlertUseCase,
    private readonly notifier: DashboardNotifierService,
  ) {
    super();
  }

  async process(job: Job<AlertJobData>): Promise<void> {
    switch (job.name) {
      case 'createAlert':
        await this.handleCreateAlert(job);
        break;
      default:
        this.logger.warn(`Unknown job name: ${job.name}`);
    }
  }

  private async handleCreateAlert(job: Job<AlertJobData>): Promise<void> {
    this.logger.log(`Processing alert job ${job.id} for event ${job.data.eventId}`);
    try {
      const alert = await this.createAlertUseCase.execute({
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
