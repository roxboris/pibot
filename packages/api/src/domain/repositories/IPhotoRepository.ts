import { Photo } from '../entities/Photo';

export interface PhotoFilter {
  categoryId?: string;
  isActive?: boolean;
  isLteOnly?: boolean;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
}

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface IPhotoRepository {
  findById(id: string): Promise<Photo | null>;
  findAll(filter: PhotoFilter, pagination: PaginationParams): Promise<PaginatedResult<Photo>>;
  save(photo: Photo): Promise<Photo>;
  update(photo: Photo): Promise<Photo>;
  delete(id: string): Promise<void>;
}
