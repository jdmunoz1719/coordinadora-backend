export abstract class ISeverityLevelProviderPort {
  abstract isAlertable(severityId: number): Promise<boolean>;
}
