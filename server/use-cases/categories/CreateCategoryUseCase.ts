import { ICategoryRepository } from '../../domain/interfaces/ICategoryRepository';
import { Category } from '../../../src/types';

export class CreateCategoryUseCase {
  constructor(private categoryRepo: ICategoryRepository) {}

  async execute(name: string, description?: string): Promise<Category> {
    if (!name || !name.trim()) {
      throw new Error('El nombre de la categoría es obligatorio');
    }

    const cleanName = name.trim();
    const cleanId = cleanName.toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/(^_+|_+$)/g, '');

    const finalId = cleanId || `cat_${Date.now()}`;

    // Verify duplication
    const categories = await this.categoryRepo.getAll();
    if (categories.some(c => c.id === finalId)) {
      throw new Error('Ya existe una categoría idéntica o similar');
    }

    const newCategory: Category = {
      id: finalId,
      name: cleanName,
      description: description || ''
    };

    return this.categoryRepo.create(newCategory);
  }
}
