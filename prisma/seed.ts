import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';
import { Category, Product, LandingTexts } from '../src/types';

const prisma = new PrismaClient();
const dataDir = path.join(process.cwd(), 'server', 'db', 'data');

function readJson<T>(fileName: string): T {
  const filePath = path.join(dataDir, fileName);
  return JSON.parse(fs.readFileSync(filePath, 'utf-8')) as T;
}

async function main() {
  const categories = readJson<Category[]>('categories.json');
  const products = readJson<Product[]>('products.json');
  const landingTexts = readJson<LandingTexts>('landing_texts.json');

  for (const category of categories) {
    await prisma.category.upsert({
      where: { id: category.id },
      update: {
        name: category.name,
        description: category.description,
      },
      create: {
        id: category.id,
        name: category.name,
        description: category.description,
      },
    });
  }

  for (const product of products) {
    await prisma.product.upsert({
      where: { id: product.id },
      update: {
        name: product.name,
        description: product.description,
        categoryId: product.category,
        isFitness: product.isFitness,
        onDemandOnly: product.onDemandOnly ?? false,
        sizes: product.sizes ?? undefined,
        prices: product.prices ?? undefined,
        priceText: product.priceText,
        image: product.image,
        optionsLabel: product.optionsLabel,
        options: product.options ?? undefined,
        minimumQuantity: product.minimumQuantity,
      },
      create: {
        id: product.id,
        name: product.name,
        description: product.description,
        categoryId: product.category,
        isFitness: product.isFitness,
        onDemandOnly: product.onDemandOnly ?? false,
        sizes: product.sizes ?? undefined,
        prices: product.prices ?? undefined,
        priceText: product.priceText,
        image: product.image,
        optionsLabel: product.optionsLabel,
        options: product.options ?? undefined,
        minimumQuantity: product.minimumQuantity,
      },
    });
  }

  await prisma.landingTexts.upsert({
    where: { id: 'default' },
    update: landingTexts,
    create: {
      id: 'default',
      ...landingTexts,
    },
  });

  await prisma.businessSettings.upsert({
    where: { id: 'default' },
    update: {
      brandName: process.env.BUSINESS_BRAND_NAME || 'Dulce Limon',
      whatsappNumber: process.env.BUSINESS_WHATSAPP_NUMBER || '5492615332771',
      instagramUrl: process.env.BUSINESS_INSTAGRAM_URL || 'https://www.instagram.com/dulcelimon____',
      instagramUser: process.env.BUSINESS_INSTAGRAM_USER || '@dulcelimon____',
      address: process.env.BUSINESS_ADDRESS || 'Godoy Cruz, Mendoza, Argentina.',
      deliveryNotice: process.env.BUSINESS_DELIVERY_NOTICE || 'Pedidos realizados con 48hs habiles de anticipacion.',
    },
    create: {
      id: 'default',
      brandName: process.env.BUSINESS_BRAND_NAME || 'Dulce Limon',
      whatsappNumber: process.env.BUSINESS_WHATSAPP_NUMBER || '5492615332771',
      instagramUrl: process.env.BUSINESS_INSTAGRAM_URL || 'https://www.instagram.com/dulcelimon____',
      instagramUser: process.env.BUSINESS_INSTAGRAM_USER || '@dulcelimon____',
      address: process.env.BUSINESS_ADDRESS || 'Godoy Cruz, Mendoza, Argentina.',
      deliveryNotice: process.env.BUSINESS_DELIVERY_NOTICE || 'Pedidos realizados con 48hs habiles de anticipacion.',
    },
  });

  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (adminEmail && adminPassword && adminPassword !== 'change-me-before-production') {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await prisma.adminUser.upsert({
      where: { email: adminEmail.toLowerCase() },
      update: {
        passwordHash,
        name: process.env.ADMIN_NAME || 'Dulce Limon Admin',
      },
      create: {
        email: adminEmail.toLowerCase(),
        passwordHash,
        name: process.env.ADMIN_NAME || 'Dulce Limon Admin',
      },
    });
  } else {
    console.warn('[seed] ADMIN_EMAIL/ADMIN_PASSWORD no configurados; no se creo usuario admin.');
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
