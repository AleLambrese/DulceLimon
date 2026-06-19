import { PrismaClient } from '@prisma/client';
import { BusinessSettings } from '../../../src/types';
import { IBusinessSettingsRepository } from '../../domain/interfaces/IBusinessSettingsRepository';

const DEFAULT_ID = 'default';

export class PrismaBusinessSettingsRepository implements IBusinessSettingsRepository {
  constructor(private db: PrismaClient) {}

  async get(): Promise<BusinessSettings> {
    const row = await this.db.businessSettings.findUnique({ where: { id: DEFAULT_ID } });
    if (!row) {
      return {
        brandName: process.env.BUSINESS_BRAND_NAME || 'Dulce Limon',
        whatsappNumber: process.env.BUSINESS_WHATSAPP_NUMBER || '5492615332771',
        instagramUrl: process.env.BUSINESS_INSTAGRAM_URL || 'https://www.instagram.com/dulcelimon____',
        instagramUser: process.env.BUSINESS_INSTAGRAM_USER || '@dulcelimon____',
        address: process.env.BUSINESS_ADDRESS || 'Godoy Cruz, Mendoza, Argentina.',
        deliveryNotice: process.env.BUSINESS_DELIVERY_NOTICE || 'Pedidos realizados con 48hs habiles de anticipacion.',
      };
    }

    return {
      brandName: row.brandName,
      whatsappNumber: row.whatsappNumber,
      instagramUrl: row.instagramUrl,
      instagramUser: row.instagramUser,
      address: row.address,
      deliveryNotice: row.deliveryNotice,
    };
  }

  async update(settings: Partial<BusinessSettings>): Promise<BusinessSettings> {
    const current = await this.get();
    const next = {
      ...current,
      ...settings,
    };

    const row = await this.db.businessSettings.upsert({
      where: { id: DEFAULT_ID },
      update: next,
      create: {
        id: DEFAULT_ID,
        ...next,
      },
    });

    return {
      brandName: row.brandName,
      whatsappNumber: row.whatsappNumber,
      instagramUrl: row.instagramUrl,
      instagramUser: row.instagramUser,
      address: row.address,
      deliveryNotice: row.deliveryNotice,
    };
  }
}
