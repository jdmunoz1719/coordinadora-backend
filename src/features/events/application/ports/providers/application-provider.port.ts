export abstract class IApplicationProviderPort {
  abstract validate(applicationId: string): Promise<void>;
}
