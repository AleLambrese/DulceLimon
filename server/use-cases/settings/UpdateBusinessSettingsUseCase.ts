import { BusinessSettings } from '../../../src/types';
import { IBusinessSettingsRepository } from '../../domain/interfaces/IBusinessSettingsRepository';

export class UpdateBusinessSettingsUseCase {
  constructor(private settingsRepo: IBusinessSettingsRepository) {}

  async execute(settings: Partial<BusinessSettings>) {
    return this.settingsRepo.update(settings);
  }
}
