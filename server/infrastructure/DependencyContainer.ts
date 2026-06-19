import { JsonFileCategoryRepository } from './repositories/JsonFileCategoryRepository';
import { JsonFileProductRepository } from './repositories/JsonFileProductRepository';
import { JsonFileLandingTextsRepository } from './repositories/JsonFileLandingTextsRepository';
import { PrismaCategoryRepository } from './repositories/PrismaCategoryRepository';
import { PrismaProductRepository } from './repositories/PrismaProductRepository';
import { PrismaLandingTextsRepository } from './repositories/PrismaLandingTextsRepository';
import { PrismaBusinessSettingsRepository } from './repositories/PrismaBusinessSettingsRepository';
import { EnvBusinessSettingsRepository } from './repositories/EnvBusinessSettingsRepository';
import { prisma } from './prismaClient';

import { ICategoryRepository } from '../domain/interfaces/ICategoryRepository';
import { IProductRepository } from '../domain/interfaces/IProductRepository';
import { ILandingTextsRepository } from '../domain/interfaces/ILandingTextsRepository';
import { IBusinessSettingsRepository } from '../domain/interfaces/IBusinessSettingsRepository';

import { GetCategoriesUseCase } from '../use-cases/categories/GetCategoriesUseCase';
import { CreateCategoryUseCase } from '../use-cases/categories/CreateCategoryUseCase';
import { UpdateCategoryUseCase } from '../use-cases/categories/UpdateCategoryUseCase';
import { DeleteCategoryUseCase } from '../use-cases/categories/DeleteCategoryUseCase';

import { GetProductsUseCase } from '../use-cases/products/GetProductsUseCase';
import { CreateProductUseCase } from '../use-cases/products/CreateProductUseCase';
import { UpdateProductUseCase } from '../use-cases/products/UpdateProductUseCase';
import { DeleteProductUseCase } from '../use-cases/products/DeleteProductUseCase';

import { GetLandingTextsUseCase } from '../use-cases/landing/GetLandingTextsUseCase';
import { UpdateLandingTextsUseCase } from '../use-cases/landing/UpdateLandingTextsUseCase';
import { GetBusinessSettingsUseCase } from '../use-cases/settings/GetBusinessSettingsUseCase';
import { UpdateBusinessSettingsUseCase } from '../use-cases/settings/UpdateBusinessSettingsUseCase';

export class DependencyContainer {
  // Repositories
  public readonly categoryRepository: ICategoryRepository;
  public readonly productRepository: IProductRepository;
  public readonly landingTextsRepository: ILandingTextsRepository;
  public readonly businessSettingsRepository: IBusinessSettingsRepository;

  // Use Cases
  public readonly getCategoriesUseCase: GetCategoriesUseCase;
  public readonly createCategoryUseCase: CreateCategoryUseCase;
  public readonly updateCategoryUseCase: UpdateCategoryUseCase;
  public readonly deleteCategoryUseCase: DeleteCategoryUseCase;

  public readonly getProductsUseCase: GetProductsUseCase;
  public readonly createProductUseCase: CreateProductUseCase;
  public readonly updateProductUseCase: UpdateProductUseCase;
  public readonly deleteProductUseCase: DeleteProductUseCase;

  public readonly getLandingTextsUseCase: GetLandingTextsUseCase;
  public readonly updateLandingTextsUseCase: UpdateLandingTextsUseCase;
  public readonly getBusinessSettingsUseCase: GetBusinessSettingsUseCase;
  public readonly updateBusinessSettingsUseCase: UpdateBusinessSettingsUseCase;

  private static instance: DependencyContainer | null = null;

  private constructor() {
    // 1. Resolve repository implementations.
    // Production uses PostgreSQL through Prisma. Local fallback keeps the old JSON files
    // usable until a DATABASE_URL is configured.
    if (process.env.DATABASE_URL) {
      this.categoryRepository = new PrismaCategoryRepository(prisma);
      this.productRepository = new PrismaProductRepository(prisma);
      this.landingTextsRepository = new PrismaLandingTextsRepository(prisma);
      this.businessSettingsRepository = new PrismaBusinessSettingsRepository(prisma);
    } else {
      console.warn('[config] DATABASE_URL is not set. Using local JSON repositories for development only.');
      this.categoryRepository = new JsonFileCategoryRepository();
      this.productRepository = new JsonFileProductRepository();
      this.landingTextsRepository = new JsonFileLandingTextsRepository();
      this.businessSettingsRepository = new EnvBusinessSettingsRepository();
    }

    // 2. Instantiate and wire Use Cases
    this.getCategoriesUseCase = new GetCategoriesUseCase(this.categoryRepository);
    this.createCategoryUseCase = new CreateCategoryUseCase(this.categoryRepository);
    this.updateCategoryUseCase = new UpdateCategoryUseCase(this.categoryRepository);
    this.deleteCategoryUseCase = new DeleteCategoryUseCase(this.categoryRepository, this.productRepository);

    this.getProductsUseCase = new GetProductsUseCase(this.productRepository);
    this.createProductUseCase = new CreateProductUseCase(this.productRepository);
    this.updateProductUseCase = new UpdateProductUseCase(this.productRepository);
    this.deleteProductUseCase = new DeleteProductUseCase(this.productRepository);

    this.getLandingTextsUseCase = new GetLandingTextsUseCase(this.landingTextsRepository);
    this.updateLandingTextsUseCase = new UpdateLandingTextsUseCase(this.landingTextsRepository);

    this.getBusinessSettingsUseCase = new GetBusinessSettingsUseCase(this.businessSettingsRepository);
    this.updateBusinessSettingsUseCase = new UpdateBusinessSettingsUseCase(this.businessSettingsRepository);
  }

  /**
   * Singleton pattern to resolve dependency instances cleanly.
   */
  public static getInstance(): DependencyContainer {
    if (!DependencyContainer.instance) {
      DependencyContainer.instance = new DependencyContainer();
    }
    return DependencyContainer.instance;
  }
}
