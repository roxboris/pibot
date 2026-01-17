import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { PrismaUserRepository } from '../../infrastructure/repositories/PrismaUserRepository';
import { CreateUserUseCase } from '../../application/usecases/CreateUserUseCase';

const router = Router();
const prisma = new PrismaClient();
const userRepository = new PrismaUserRepository(prisma);
const createUserUseCase = new CreateUserUseCase(userRepository);

router.post('/ensure', async (req, res, next) => {
  try {
    const { telegramId, username, firstName, lastName } = req.body;
    const user = await createUserUseCase.execute({
      telegramId: BigInt(telegramId),
      username,
      firstName,
      lastName
    });
    res.json(user.toJSON());
  } catch (error) {
    next(error);
  }
});

router.get('/telegram/:telegramId', async (req, res, next) => {
  try {
    const user = await userRepository.findByTelegramId(BigInt(req.params.telegramId));
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user.toJSON());
  } catch (error) {
    next(error);
  }
});

export { router as userRouter };
