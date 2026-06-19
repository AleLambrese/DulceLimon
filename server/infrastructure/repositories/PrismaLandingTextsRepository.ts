import { PrismaClient } from '@prisma/client';
import { LandingTexts } from '../../../src/types';
import { ILandingTextsRepository } from '../../domain/interfaces/ILandingTextsRepository';

const DEFAULT_ID = 'default';

function mapLandingTexts(row: NonNullable<Awaited<ReturnType<PrismaClient['landingTexts']['findUnique']>>>): LandingTexts {
  const { id, createdAt, updatedAt, ...texts } = row;
  return texts;
}

export class PrismaLandingTextsRepository implements ILandingTextsRepository {
  constructor(private db: PrismaClient) {}

  async get(): Promise<LandingTexts> {
    const row = await this.db.landingTexts.findUnique({ where: { id: DEFAULT_ID } });
    if (!row) {
      throw new Error('No hay textos de landing cargados. Ejecuta npm run db:seed.');
    }
    return mapLandingTexts(row);
  }

  async update(texts: LandingTexts): Promise<LandingTexts> {
    const row = await this.db.landingTexts.upsert({
      where: { id: DEFAULT_ID },
      update: texts,
      create: {
        id: DEFAULT_ID,
        ...texts,
      },
    });
    return mapLandingTexts(row);
  }
}
