export class PaginationHelper {
  static calculateOffset(page: number, limit: number): number {
    return (page - 1) * limit;
  }

  static calculateSkip(page: number, limit: number): number {
    return this.calculateOffset(page, limit);
  }

  static validatePagination(page: number, limit: number): void {
    if (page < 1) {
      throw new Error('Page must be >= 1');
    }
    if (limit < 1) {
      throw new Error('Limit must be >= 1');
    }
  }
}
