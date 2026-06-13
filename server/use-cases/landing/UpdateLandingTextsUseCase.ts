import { ILandingTextsRepository } from '../../domain/interfaces/ILandingTextsRepository';
import { LandingTexts } from '../../../src/types';

export class UpdateLandingTextsUseCase {
  constructor(private landingTextsRepo: ILandingTextsRepository) {}

  async execute(texts: LandingTexts): Promise<LandingTexts> {
    if (!texts || typeof texts !== 'object') {
      throw new Error('El formato de los textos no es válido');
    }
    return this.landingTextsRepo.update(texts);
  }
}
