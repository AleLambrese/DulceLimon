import { ICategoryRepository } from '../../domain/interfaces/ICategoryRepository';
import { Category } from '../../../src/types';

export class UpdateCategoryUseCase {
  constructor(private categoryRepo: ICategoryRepository) {}

  async execute(id: string, name?: string, description?: string): Promise<Category> {
    const existing = await this.categoryRepo.getById(id);
    if (!existing) {
      throw new Error('La categoría especificada no fue encontrada');
    }

    const updates: Partial<Category> = {};
    if (name !== undefined) updates.name = name.trim() || existing.name;
    if (description !== undefined) updates.description = description;

    return this.categoryRepo.update(id, updates);
  }
}
