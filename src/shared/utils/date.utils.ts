export class DateUtils {
  static addMinutes(date: Date, minutes: number): Date {
    return new Date(date.getTime() + minutes * 60000);
  }

  static isExpired(date: Date): boolean {
    return date < new Date();
  }

  static getHoursUntil(targetDate: Date): number {
    const now = new Date();
    return Math.round((targetDate.getTime() - now.getTime()) / 3600000);
  }
}
