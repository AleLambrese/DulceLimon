import { BusinessSettings } from '../../../src/types';
import { IBusinessSettingsRepository } from '../../domain/interfaces/IBusinessSettingsRepository';

export class EnvBusinessSettingsRepository implements IBusinessSettingsRepository {
  async get(): Promise<BusinessSettings> {
    return {
      brandName: process.env.BUSINESS_BRAND_NAME || 'Dulce Limon',
      whatsappNumber: process.env.BUSINESS_WHATSAPP_NUMBER || '5492615332771',
      instagramUrl: process.env.BUSINESS_INSTAGRAM_URL || 'https://www.instagram.com/dulcelimon____',
      instagramUser: process.env.BUSINESS_INSTAGRAM_USER || '@dulcelimon____',
      address: process.env.BUSINESS_ADDRESS || 'Godoy Cruz, Mendoza, Argentina.',
      deliveryNotice: process.env.BUSINESS_DELIVERY_NOTICE || 'Pedidos realizados con 48hs habiles de anticipacion.',
    };
  }

  async update(settings: Partial<BusinessSettings>): Promise<BusinessSettings> {
    return {
      ...(await this.get()),
      ...settings,
    };
  }
}
