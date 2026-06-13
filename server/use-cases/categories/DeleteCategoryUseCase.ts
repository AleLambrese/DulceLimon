import { ICategoryRepository } from '../../domain/interfaces/ICategoryRepository';
import { IProductRepository } from '../../domain/interfaces/IProductRepository';

export class DeleteCategoryUseCase {
  constructor(
    private categoryRepo: ICategoryRepository,
    private productRepo: IProductRepository
  ) {}

  async execute(id: string): Promise<boolean> {
    const existing = await this.categoryRepo.getById(id);
    if (!existing) {
      throw new Error('La categoría especificada no existe');
    }

    // Cascade: products belonging to this category must fall back to 'otros'
    const products = await this.productRepo.getAll();
    for (const prod of products) {
      if (prod.category === id) {
        await this.productRepo.update(prod.id, { category: 'otros' });
      }
    }

    return this.categoryRepo.delete(id);
  }
}
