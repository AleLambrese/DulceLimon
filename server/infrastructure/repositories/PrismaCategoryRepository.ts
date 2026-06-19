import { PrismaClient } from '@prisma/client';
import { Category } from '../../../src/types';
import { ICategoryRepository } from '../../domain/interfaces/ICategoryRepository';

export class PrismaCategoryRepository implements ICategoryRepository {
  constructor(private db: PrismaClient) {}

  async getAll(): Promise<Category[]> {
    return this.db.category.findMany({
      orderBy: { name: 'asc' },
      select: {
        id: true,
        name: true,
        description: true,
      },
    });
  }

  async getById(id: string): Promise<Category | null> {
    return this.db.category.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        description: true,
      },
    });
  }

  async create(category: Category): Promise<Category> {
    return this.db.category.create({
      data: category,
      select: {
        id: true,
        name: true,
        description: true,
      },
    });
  }

  async update(id: string, category: Partial<Category>): Promise<Category> {
    return this.db.category.update({
      where: { id },
      data: {
        name: category.name,
        description: category.description,
      },
      select: {
        id: true,
        name: true,
        description: true,
      },
    });
  }

  async delete(id: string): Promise<boolean> {
    try {
      await this.db.category.delete({ where: { id } });
      return true;
    } catch {
      return false;
    }
  }
}
