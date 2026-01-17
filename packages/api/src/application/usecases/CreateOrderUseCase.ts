import { IOrderRepository } from '../../domain/repositories/IOrderRepository';
import { IPhotoRepository } from '../../domain/repositories/IPhotoRepository';
import { IUserRepository } from '../../domain/repositories/IUserRepository';
import { Order } from '../../domain/entities/Order';

export interface CreateOrderDTO {
  userId: string;
  photoId: string;
}

export class CreateOrderUseCase {
  constructor(
    private readonly orderRepository: IOrderRepository,
    private readonly photoRepository: IPhotoRepository,
    private readonly userRepository: IUserRepository
  ) {}

  async execute(dto: CreateOrderDTO): Promise<Order> {
    const user = await this.userRepository.findById(dto.userId);
    if (!user) throw new Error('User not found');
    if (user.isBlocked) throw new Error('User is blocked');

    const photo = await this.photoRepository.findById(dto.photoId);
    if (!photo) throw new Error('Photo not found');
    if (!photo.isAvailableForPurchase()) throw new Error('Photo is not available');

    const order = Order.create({
      userId: dto.userId,
      photoId: dto.photoId,
      amount: photo.price
    });

    return await this.orderRepository.save(order);
  }
}
