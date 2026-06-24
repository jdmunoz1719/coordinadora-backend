export const PRIORITIES = {
  P0: 'P0',
  P1: 'P1',
  P2: 'P2',
  P3: 'P3',
} as const;

export type Priority = (typeof PRIORITIES)[keyof typeof PRIORITIES];
