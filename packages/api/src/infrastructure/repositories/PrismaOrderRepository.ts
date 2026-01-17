import { PrismaClient } from '@prisma/client';
import { IOrderRepository, OrderFilter } from '../../domain/repositories/IOrderRepository';
import { Order } from '../../domain/entities/Order';
import { PaginationParams, PaginatedResult } from '../../domain/repositories/IPhotoRepository';

export class PrismaOrderRepository implements IOrderRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findById(id: string): Promise<Order | null> {
    const order = await this.prisma.order.findUnique({ where: { id } });
    return order ? Order.reconstitute({ ...order, amount: Number(order.amount) }) : null;
  }

  async findByOrderNumber(orderNumber: string): Promise<Order | null> {
    const order = await this.prisma.order.findUnique({ where: { orderNumber } });
    return order ? Order.reconstitute({ ...order, amount: Number(order.amount) }) : null;
  }

  async findByUserId(userId: string, pagination: PaginationParams): Promise<PaginatedResult<Order>> {
    const [orders, total] = await Promise.all([
      this.prisma.order.findMany({
        where: { userId },
        skip: (pagination.page - 1) * pagination.limit,
        take: pagination.limit,
        orderBy: { createdAt: 'desc' }
      }),
      this.prisma.order.count({ where: { userId } })
    ]);

    return {
      data: orders.map(o => Order.reconstitute({ ...o, amount: Number(o.amount) })),
      total,
      page: pagination.page,
      limit: pagination.limit,
      totalPages: Math.ceil(total / pagination.limit)
    };
  }

  async findAll(filter: OrderFilter, pagination: PaginationParams): Promise<PaginatedResult<Order>> {
    const where: any = {};
    if (filter.userId) where.userId = filter.userId;
    if (filter.photoId) where.photoId = filter.photoId;
    if (filter.status) where.status = filter.status;

    const [orders, total] = await Promise.all([
      this.prisma.order.findMany({
        where,
        skip: (pagination.page - 1) * pagination.limit,
        take: pagination.limit,
        orderBy: { createdAt: 'desc' }
      }),
      this.prisma.order.count({ where })
    ]);

    return {
      data: orders.map(o => Order.reconstitute({ ...o, amount: Number(o.amount) })),
      total,
      page: pagination.page,
      limit: pagination.limit,
      totalPages: Math.ceil(total / pagination.limit)
    };
  }

  async save(order: Order): Promise<Order> {
    const data = order.toJSON();
    const created = await this.prisma.order.create({ data });
    return Order.reconstitute({ ...created, amount: Number(created.amount) });
  }

  async update(order: Order): Promise<Order> {
    const data = order.toJSON();
    const updated = await this.prisma.order.update({
      where: { id: data.id },
      data
    });
    return Order.reconstitute({ ...updated, amount: Number(updated.amount) });
  }
}
