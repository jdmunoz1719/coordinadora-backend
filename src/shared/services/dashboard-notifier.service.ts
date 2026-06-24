import { Injectable } from '@nestjs/common';

// ponytail: thin event-bus so features don't import the gateway directly (no cross-feature coupling).
// Gateway subscribes to this service on module init.
type Handler = (data: any, excludeSocketId?: string) => void;

@Injectable()
export class DashboardNotifierService {
  private handlers: Record<string, Handler[]> = {};

  on(event: string, handler: Handler) {
    (this.handlers[event] ??= []).push(handler);
  }

  emit(event: string, data: any) {
    for (const h of this.handlers[event] ?? []) h(data, undefined);
  }

  emitExcept(event: string, data: any, excludeSocketId: string) {
    for (const h of this.handlers[event] ?? []) h(data, excludeSocketId);
  }
}
