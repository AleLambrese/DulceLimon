import fs from 'fs';
import path from 'path';
import { ICategoryRepository } from '../../domain/interfaces/ICategoryRepository';
import { Category } from '../../../src/types';

export class JsonFileCategoryRepository implements ICategoryRepository {
  private dbDir: string;
  private filePath: string;
  private defaultCategories: Category[] = [
    { id: 'tortas_heladas', name: 'Tortas Heladas', description: 'Nuestras icónicas tortas con helado y rellenos ultra cremosos' },
    { id: 'tartas', name: 'Tartas Clásicas', description: 'Clásicos tradicionales mendozinos con frutas, cremas y dulce de leche' },
    { id: 'alfajores_golosinas', name: 'Alfajores y Golosinas', description: 'Alfajores artesanales de maicena, sablée, conitos de dulce de leche y cookies' },
    { id: 'desayunos_personalizados', name: 'Desayunos Especiales', description: 'Cajas de obsequio dulce completas y personalizadas' },
    { id: 'linea_fitness', name: 'Línea Fitness', description: 'Postres saludables equilibrados sin azúcar refinada y altos en fibra' }
  ];

  constructor() {
    this.dbDir = path.join(process.cwd(), 'server', 'db', 'data');
    this.filePath = path.join(this.dbDir, 'categories.json');
    this.ensureDbDir();
  }

  private ensureDbDir(): void {
    if (!fs.existsSync(this.dbDir)) {
      fs.mkdirSync(this.dbDir, { recursive: true });
    }
  }

  private saveSync(categories: Category[]): void {
    this.ensureDbDir();
    const tempPath = `${this.filePath}.tmp`;
    fs.writeFileSync(tempPath, JSON.stringify(categories, null, 2), 'utf-8');
    fs.renameSync(tempPath, this.filePath);
  }

  async getAll(): Promise<Category[]> {
    this.ensureDbDir();
    if (!fs.existsSync(this.filePath)) {
      this.saveSync(this.defaultCategories);
      return this.defaultCategories;
    }
    try {
      const data = fs.readFileSync(this.filePath, 'utf-8');
      return JSON.parse(data);
    } catch (err) {
      console.error('[Clean Arch] Error reading categories file, returning defaults:', err);
      return this.defaultCategories;
    }
  }

  async getById(id: string): Promise<Category | null> {
    const list = await this.getAll();
    return list.find(c => c.id === id) || null;
  }

  async create(category: Category): Promise<Category> {
    const list = await this.getAll();
    list.push(category);
    this.saveSync(list);
    return category;
  }

  async update(id: string, category: Partial<Category>): Promise<Category> {
    const list = await this.getAll();
    const index = list.findIndex(c => c.id === id);
    if (index === -1) {
      throw new Error(`Category with ID ${id} not found.`);
    }

    list[index] = {
      ...list[index],
      ...category,
      id // Maintain initial ID invariant code
    };

    this.saveSync(list);
    return list[index];
  }

  async delete(id: string): Promise<boolean> {
    const list = await this.getAll();
    const filtered = list.filter(c => c.id !== id);
    if (filtered.length === list.length) {
      return false; // Not found/nothing deleted
    }
    this.saveSync(filtered);
    return true;
  }
}
