import { PrismaClient } from '@prisma/client';
import { IPhotoRepository, PhotoFilter, PaginationParams, PaginatedResult } from '../../domain/repositories/IPhotoRepository';
import { Photo } from '../../domain/entities/Photo';

export class PrismaPhotoRepository implements IPhotoRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findById(id: string): Promise<Photo | null> {
    const photo = await this.prisma.photo.findUnique({ where: { id } });
    return photo ? Photo.reconstitute({ ...photo, price: Number(photo.price) }) : null;
  }

  async findAll(filter: PhotoFilter, pagination: PaginationParams): Promise<PaginatedResult<Photo>> {
    const where: any = {};
    
    if (filter.categoryId) where.categoryId = filter.categoryId;
    if (filter.isActive !== undefined) where.isActive = filter.isActive;
    if (filter.isLteOnly) where.isLte = true;
    if (filter.search) {
      where.OR = [
        { title: { contains: filter.search, mode: 'insensitive' } },
        { description: { contains: filter.search, mode: 'insensitive' } }
      ];
    }

    const [photos, total] = await Promise.all([
      this.prisma.photo.findMany({
        where,
        skip: (pagination.page - 1) * pagination.limit,
        take: pagination.limit,
        orderBy: { createdAt: 'desc' }
      }),
      this.prisma.photo.count({ where })
    ]);

    return {
      data: photos.map(p => Photo.reconstitute({ ...p, price: Number(p.price) })),
      total,
      page: pagination.page,
      limit: pagination.limit,
      totalPages: Math.ceil(total / pagination.limit)
    };
  }

  async save(photo: Photo): Promise<Photo> {
    const data = photo.toJSON();
    const created = await this.prisma.photo.create({ data });
    return Photo.reconstitute({ ...created, price: Number(created.price) });
  }

  async update(photo: Photo): Promise<Photo> {
    const data = photo.toJSON();
    const updated = await this.prisma.photo.update({
      where: { id: data.id },
      data
    });
    return Photo.reconstitute({ ...updated, price: Number(updated.price) });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.photo.delete({ where: { id } });
  }
}
