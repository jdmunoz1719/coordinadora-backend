import { Injectable } from '@nestjs/common';

export interface EventNotification {
  eventId: string;
  traceId: string;
  severityId: number;
  severityCode: string;
  applicationId: string;
  isAlertable: boolean;
}

@Injectable()
export abstract class IEventNotifier {
  abstract notify(event: EventNotification): Promise<void>;
}
