import { PrismaClient } from '@prisma/client';
import { IProductRepository } from '../../domain/interfaces/IProductRepository';
import { Product } from '../../../src/types';

type ProductRow = Awaited<ReturnType<PrismaClient['product']['findMany']>>[number];

function toStringArray(value: unknown): string[] | undefined {
  return Array.isArray(value) ? value.map(String) : undefined;
}

function toNumberArray(value: unknown): number[] | undefined {
  return Array.isArray(value) ? value.map(Number).filter((item) => Number.isFinite(item)) : undefined;
}

function mapProduct(row: ProductRow): Product {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    category: row.categoryId,
    isFitness: row.isFitness,
    onDemandOnly: row.onDemandOnly,
    sizes: toStringArray(row.sizes),
    prices: toNumberArray(row.prices),
    priceText: row.priceText ?? undefined,
    image: row.image ?? undefined,
    optionsLabel: row.optionsLabel ?? undefined,
    options: toStringArray(row.options),
    minimumQuantity: row.minimumQuantity ?? undefined,
  };
}

export class PrismaProductRepository implements IProductRepository {
  constructor(private db: PrismaClient) {}

  async getAll(): Promise<Product[]> {
    const rows = await this.db.product.findMany({
      orderBy: [{ categoryId: 'asc' }, { name: 'asc' }],
    });
    return rows.map(mapProduct);
  }

  async getById(id: string): Promise<Product | null> {
    const row = await this.db.product.findUnique({ where: { id } });
    return row ? mapProduct(row) : null;
  }

  async create(product: Product): Promise<Product> {
    const row = await this.db.product.create({
      data: {
        id: product.id,
        name: product.name,
        description: product.description,
        categoryId: product.category,
        isFitness: product.isFitness,
        onDemandOnly: product.onDemandOnly ?? false,
        sizes: product.sizes,
        prices: product.prices,
        priceText: product.priceText,
        image: product.image,
        optionsLabel: product.optionsLabel,
        options: product.options,
        minimumQuantity: product.minimumQuantity,
      },
    });
    return mapProduct(row);
  }

  async update(id: string, product: Partial<Product>): Promise<Product> {
    const row = await this.db.product.update({
      where: { id },
      data: {
        name: product.name,
        description: product.description,
        categoryId: product.category,
        isFitness: product.isFitness,
        onDemandOnly: product.onDemandOnly,
        sizes: product.sizes,
        prices: product.prices,
        priceText: product.priceText,
        image: product.image,
        optionsLabel: product.optionsLabel,
        options: product.options,
        minimumQuantity: product.minimumQuantity,
      },
    });
    return mapProduct(row);
  }

  async delete(id: string): Promise<boolean> {
    try {
      await this.db.product.delete({ where: { id } });
      return true;
    } catch {
      return false;
    }
  }
}
