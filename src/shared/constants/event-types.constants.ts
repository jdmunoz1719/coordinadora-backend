export const EVENT_TYPES = {
  ERROR: 'ERROR',
  WARNING: 'WARNING',
  INFO: 'INFO',
  SECURITY_ALERT: 'SECURITY_ALERT',
  PERFORMANCE: 'PERFORMANCE',
} as const;

export type EventType = (typeof EVENT_TYPES)[keyof typeof EVENT_TYPES];
