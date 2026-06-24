export const INCIDENT_STATUSES = {
  OPEN: 'OPEN',
  IN_PROGRESS: 'IN_PROGRESS',
  ON_HOLD: 'ON_HOLD',
  RESOLVED: 'RESOLVED',
  CLOSED: 'CLOSED',
  WONT_FIX: 'WONT_FIX',
  DUPLICATE: 'DUPLICATE',
} as const;

export type IncidentStatus =
  (typeof INCIDENT_STATUSES)[keyof typeof INCIDENT_STATUSES];
