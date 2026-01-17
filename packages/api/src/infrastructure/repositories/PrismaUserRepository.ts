import { PrismaClient } from '@prisma/client';
import { IUserRepository } from '../../domain/repositories/IUserRepository';
import { User, UserRole } from '../../domain/entities/User';

export class PrismaUserRepository implements IUserRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findById(id: string): Promise<User | null> {
    const user = await this.prisma.user.findUnique({ where: { id } });
    return user ? User.reconstitute(user) : null;
  }

  async findByTelegramId(telegramId: bigint): Promise<User | null> {
    const user = await this.prisma.user.findUnique({ where: { telegramId } });
    return user ? User.reconstitute(user) : null;
  }

  async findByRole(role: UserRole): Promise<User[]> {
    const users = await this.prisma.user.findMany({ where: { role } });
    return users.map(u => User.reconstitute(u));
  }

  async save(user: User): Promise<User> {
    const data = user.toJSON();
    const created = await this.prisma.user.create({ data });
    return User.reconstitute(created);
  }

  async update(user: User): Promise<User> {
    const data = user.toJSON();
    const updated = await this.prisma.user.update({
      where: { id: data.id },
      data
    });
    return User.reconstitute(updated);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.user.delete({ where: { id } });
  }

  async exists(telegramId: bigint): Promise<boolean> {
    const count = await this.prisma.user.count({ where: { telegramId } });
    return count > 0;
  }
}
