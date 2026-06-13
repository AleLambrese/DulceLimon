import { JsonFileCategoryRepository } from './repositories/JsonFileCategoryRepository';
import { JsonFileProductRepository } from './repositories/JsonFileProductRepository';
import { JsonFileLandingTextsRepository } from './repositories/JsonFileLandingTextsRepository';

import { ICategoryRepository } from '../domain/interfaces/ICategoryRepository';
import { IProductRepository } from '../domain/interfaces/IProductRepository';
import { ILandingTextsRepository } from '../domain/interfaces/ILandingTextsRepository';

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

export class DependencyContainer {
  // Repositories
  public readonly categoryRepository: ICategoryRepository;
  public readonly productRepository: IProductRepository;
  public readonly landingTextsRepository: ILandingTextsRepository;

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

  private static instance: DependencyContainer | null = null;

  private constructor() {
    // 1. Resolve repository implementations
    // By default we use high-performance, atomic local JSON files.
    // Clean Architecture allows us to swap these with PostgreSQL (Supabase/Drizzle) or Mongo repositories by changing just this config!
    this.categoryRepository = new JsonFileCategoryRepository();
    this.productRepository = new JsonFileProductRepository();
    this.landingTextsRepository = new JsonFileLandingTextsRepository();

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
