import { IUserRepository } from '../../domain/repositories/IUserRepository';
import { User, UserRole } from '../../domain/entities/User';

export interface CreateUserDTO {
  telegramId: bigint;
  username?: string;
  firstName?: string;
  lastName?: string;
  role?: UserRole;
}

export class CreateUserUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(dto: CreateUserDTO): Promise<User> {
    const existingUser = await this.userRepository.findByTelegramId(dto.telegramId);
    if (existingUser) return existingUser;

    const user = User.create({
      telegramId: dto.telegramId,
      username: dto.username,
      firstName: dto.firstName,
      lastName: dto.lastName,
      role: dto.role || UserRole.CUSTOMER,
      isBlocked: false
    });

    return await this.userRepository.save(user);
  }
}
