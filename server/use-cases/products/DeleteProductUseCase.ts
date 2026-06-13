import { IProductRepository } from '../../domain/interfaces/IProductRepository';

export class DeleteProductUseCase {
  constructor(private productRepo: IProductRepository) {}

  async execute(id: string): Promise<boolean> {
    const existing = await this.productRepo.getById(id);
    if (!existing) {
      throw new Error('El producto especificado no existe');
    }
    return this.productRepo.delete(id);
  }
}
