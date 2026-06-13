import { IProductRepository } from '../../domain/interfaces/IProductRepository';
import { Product } from '../../../src/types';

export class GetProductsUseCase {
  constructor(private productRepo: IProductRepository) {}

  async execute(): Promise<Product[]> {
    return this.productRepo.getAll();
  }
}
