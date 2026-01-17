import { Order, OrderStatus } from '../entities/Order';
import { PaginationParams, PaginatedResult } from './IPhotoRepository';

export interface OrderFilter {
  userId?: string;
  photoId?: string;
  status?: OrderStatus;
}

export interface IOrderRepository {
  findById(id: string): Promise<Order | null>;
  findByOrderNumber(orderNumber: string): Promise<Order | null>;
  findByUserId(userId: string, pagination: PaginationParams): Promise<PaginatedResult<Order>>;
  findAll(filter: OrderFilter, pagination: PaginationParams): Promise<PaginatedResult<Order>>;
  save(order: Order): Promise<Order>;
  update(order: Order): Promise<Order>;
}
