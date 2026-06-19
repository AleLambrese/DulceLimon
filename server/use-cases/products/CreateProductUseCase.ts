import { IProductRepository } from '../../domain/interfaces/IProductRepository';
import { Product } from '../../../src/types';

export class CreateProductUseCase {
  constructor(private productRepo: IProductRepository) {}

  async execute(productData: Partial<Product>): Promise<Product> {
    if (!productData.name || !productData.name.trim()) {
      throw new Error('El nombre del producto es obligatorio');
    }
    if (!productData.category) {
      throw new Error('La categoría del producto es obligatoria');
    }

    const cleanName = productData.name.trim();
    const cleanId = productData.id || `prod_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

    const newProduct: Product = {
      id: cleanId,
      name: cleanName,
      description: productData.description || '',
      category: productData.category,
      isFitness: !!productData.isFitness,
      onDemandOnly: !!productData.onDemandOnly,
      sizes: Array.isArray(productData.sizes) ? productData.sizes : undefined,
      prices: Array.isArray(productData.prices) ? productData.prices.map(Number) : undefined,
      priceText: productData.priceText || undefined,
      image: productData.image || '/product-images/torta_florky_cake_1780462121889.png',
      optionsLabel: productData.optionsLabel || undefined,
      options: Array.isArray(productData.options) ? productData.options : undefined,
      minimumQuantity: productData.minimumQuantity ? Number(productData.minimumQuantity) : undefined
    };

    return this.productRepo.create(newProduct);
  }
}
