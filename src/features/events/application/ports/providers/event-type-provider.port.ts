export abstract class IEventTypeProviderPort {
  abstract validate(eventTypeId: number): Promise<void>;
}
