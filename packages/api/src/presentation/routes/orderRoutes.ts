import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { PrismaOrderRepository } from '../../infrastructure/repositories/PrismaOrderRepository';
import { PrismaPhotoRepository } from '../../infrastructure/repositories/PrismaPhotoRepository';
import { PrismaUserRepository } from '../../infrastructure/repositories/PrismaUserRepository';
import { CreateOrderUseCase } from '../../application/usecases/CreateOrderUseCase';

const router = Router();
const prisma = new PrismaClient();
const orderRepository = new PrismaOrderRepository(prisma);
const photoRepository = new PrismaPhotoRepository(prisma);
const userRepository = new PrismaUserRepository(prisma);
const createOrderUseCase = new CreateOrderUseCase(orderRepository, photoRepository, userRepository);

router.post('/', async (req, res, next) => {
  try {
    const { userId, photoId } = req.body;
    const order = await createOrderUseCase.execute({ userId, photoId });
    res.status(201).json(order.toJSON());
  } catch (error) {
    next(error);
  }
});

router.get('/:orderNumber', async (req, res, next) => {
  try {
    const order = await orderRepository.findByOrderNumber(req.params.orderNumber);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order.toJSON());
  } catch (error) {
    next(error);
  }
});

router.get('/user/:userId', async (req, res, next) => {
  try {
    const pagination = {
      page: parseInt(req.query.page as string) || 1,
      limit: parseInt(req.query.limit as string) || 20
    };
    const result = await orderRepository.findByUserId(req.params.userId, pagination);
    res.json(result);
  } catch (error) {
    next(error);
  }
});

export { router as orderRouter };
