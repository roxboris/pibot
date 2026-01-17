import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { PrismaPhotoRepository } from '../../infrastructure/repositories/PrismaPhotoRepository';

const router = Router();
const prisma = new PrismaClient();
const photoRepository = new PrismaPhotoRepository(prisma);

router.get('/', async (req, res, next) => {
  try {
    const filter = {
      categoryId: req.query.categoryId as string,
      isActive: req.query.isActive === 'true',
    };

    const pagination = {
      page: parseInt(req.query.page as string) || 1,
      limit: parseInt(req.query.limit as string) || 20
    };

    const result = await photoRepository.findAll(filter, pagination);
    res.json({
      data: result.data.map(p => p.toJSON()),
      total: result.total,
      page: result.page,
      totalPages: result.totalPages
    });
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const photo = await photoRepository.findById(req.params.id);
    if (!photo) return res.status(404).json({ message: 'Photo not found' });
    res.json(photo.toJSON());
  } catch (error) {
    next(error);
  }
});

export { router as photoRouter };
