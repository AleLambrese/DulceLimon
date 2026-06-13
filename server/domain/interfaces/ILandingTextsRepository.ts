import { LandingTexts } from '../../../src/types';

export interface ILandingTextsRepository {
  get(): Promise<LandingTexts>;
  update(texts: LandingTexts): Promise<LandingTexts>;
}
