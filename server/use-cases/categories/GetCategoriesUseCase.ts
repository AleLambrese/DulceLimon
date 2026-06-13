import { ICategoryRepository } from '../../domain/interfaces/ICategoryRepository';
import { Category } from '../../../src/types';

export class GetCategoriesUseCase {
  constructor(private categoryRepo: ICategoryRepository) {}

  async execute(): Promise<Category[]> {
    return this.categoryRepo.getAll();
  }
}
