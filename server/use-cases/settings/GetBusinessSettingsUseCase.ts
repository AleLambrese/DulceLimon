import { IBusinessSettingsRepository } from '../../domain/interfaces/IBusinessSettingsRepository';

export class GetBusinessSettingsUseCase {
  constructor(private settingsRepo: IBusinessSettingsRepository) {}

  async execute() {
    return this.settingsRepo.get();
  }
}
