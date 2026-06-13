import { IProductRepository } from '../../domain/interfaces/IProductRepository';
import { Product } from '../../../src/types';

export class UpdateProductUseCase {
  constructor(private productRepo: IProductRepository) {}

  async execute(id: string, updateData: Partial<Product>): Promise<Product> {
    const existing = await this.productRepo.getById(id);
    if (!existing) {
      throw new Error('El producto no fue encontrado en el catálogo');
    }

    const cleanedData: Partial<Product> = { ...updateData };
    if (cleanedData.name !== undefined) cleanedData.name = cleanedData.name.trim();
    if (cleanedData.prices !== undefined && Array.isArray(cleanedData.prices)) {
      cleanedData.prices = cleanedData.prices.map(Number);
    }
    if (cleanedData.minimumQuantity !== undefined && cleanedData.minimumQuantity !== null) {
      cleanedData.minimumQuantity = Number(cleanedData.minimumQuantity);
    }

    return this.productRepo.update(id, cleanedData);
  }
}
