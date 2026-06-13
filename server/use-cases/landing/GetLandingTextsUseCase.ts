import { ILandingTextsRepository } from '../../domain/interfaces/ILandingTextsRepository';
import { LandingTexts } from '../../../src/types';

export class GetLandingTextsUseCase {
  constructor(private landingTextsRepo: ILandingTextsRepository) {}

  async execute(): Promise<LandingTexts> {
    return this.landingTextsRepo.get();
  }
}
