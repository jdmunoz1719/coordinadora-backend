export class ResponseDto<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: string;

  constructor(data?: T, error?: string) {
    this.success = !error;
    this.data = data;
    this.error = error;
    this.timestamp = new Date().toISOString();
  }
}
