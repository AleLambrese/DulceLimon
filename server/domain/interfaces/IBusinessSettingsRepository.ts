import { BusinessSettings } from '../../../src/types';

export interface IBusinessSettingsRepository {
  get(): Promise<BusinessSettings>;
  update(settings: Partial<BusinessSettings>): Promise<BusinessSettings>;
}
