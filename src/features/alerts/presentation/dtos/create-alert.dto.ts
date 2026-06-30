import { IsNumber, IsString } from 'class-validator';

export class CreateAlertDto {
  @IsNumber()
  severityId: number;

  @IsNumber()
  statusId: number;

  @IsString()
  applicationId: string;

  @IsString()
  sourceEventId: string;
}
