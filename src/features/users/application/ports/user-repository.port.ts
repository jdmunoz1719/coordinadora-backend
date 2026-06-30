
export abstract class IUserRepository {
  abstract existsById(id: string): Promise<boolean>;
}
