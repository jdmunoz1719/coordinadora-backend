export interface PageInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface Paginated<T> {
  items: T[];
  pageInfo: PageInfo;
}

export interface DomainEvent {
  aggregateId: string;
  eventType: string;
  timestamp: Date;
  data: any;
}
