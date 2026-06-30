import { TotalEventsByApplicationDto } from './dtos/total-events-by-application.dto';
import { TotalEventsBySeverityDto } from './dtos/total-events-by-severity.dto';

export abstract class IEventCachePort {
  abstract getTotalByApplication(): Promise<TotalEventsByApplicationDto[] | null>;
  abstract setTotalByApplication(data: TotalEventsByApplicationDto[]): Promise<void>;
  abstract getTotalBySeverity(): Promise<TotalEventsBySeverityDto[] | null>;
  abstract setTotalBySeverity(data: TotalEventsBySeverityDto[]): Promise<void>;
}
