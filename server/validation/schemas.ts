import { z } from 'zod';

const optionalString = z.string().trim().optional().nullable();
const stringArray = z.array(z.string().trim().min(1)).optional();
const priceArray = z.array(z.coerce.number().int().nonnegative()).optional();

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(8),
});

export const categoryCreateSchema = z.object({
  name: z.string().trim().min(2),
  description: z.string().trim().optional().default(''),
});

export const categoryUpdateSchema = z.object({
  name: z.string().trim().min(2).optional(),
  description: z.string().trim().optional(),
});

const productBaseSchema = z.object({
  id: z.string().trim().min(1).optional(),
  name: z.string().trim().min(2),
  description: z.string().trim().optional().default(''),
  category: z.string().trim().min(1),
  isFitness: z.coerce.boolean().default(false),
  onDemandOnly: z.coerce.boolean().optional().default(false),
  sizes: stringArray,
  prices: priceArray,
  priceText: optionalString,
  image: z
    .string()
    .trim()
    .max(2_000, 'La imagen debe ser una URL o ruta publica, no base64.')
    .refine((value) => !value || !value.startsWith('data:'), 'No se aceptan imagenes base64. Usar Supabase Storage, Cloudinary o /product-images/.')
    .optional()
    .nullable(),
  optionsLabel: optionalString,
  options: stringArray,
  minimumQuantity: z.coerce.number().int().positive().optional().nullable(),
});

export const productSchema = productBaseSchema.superRefine((data, ctx) => {
    if (!data.onDemandOnly && (!data.prices || data.prices.length === 0)) {
      ctx.addIssue({
        code: 'custom',
        message: 'Los productos sin cotizacion manual deben tener al menos un precio.',
        path: ['prices'],
      });
    }
    if (data.sizes && data.prices && data.sizes.length !== data.prices.length) {
      ctx.addIssue({
        code: 'custom',
        message: 'La cantidad de medidas debe coincidir con la cantidad de precios.',
        path: ['sizes'],
      });
    }
  });

export const productUpdateSchema = productBaseSchema.partial().superRefine((data, ctx) => {
  if (data.sizes && data.prices && data.sizes.length !== data.prices.length) {
    ctx.addIssue({
      code: 'custom',
      message: 'La cantidad de medidas debe coincidir con la cantidad de precios.',
      path: ['sizes'],
    });
  }
});

export const landingTextsSchema = z.object({
  tagline: z.string(),
  titlePart1: z.string(),
  titleArtesanal: z.string(),
  titlePart2: z.string(),
  titleSaludable: z.string(),
  titlePart3: z.string(),
  heroSubtitle: z.string(),
  heroWelcomeTitle: z.string(),
  heroWelcomeQuote: z.string(),
  footerAboutText: z.string(),
  footerAddress: z.string(),
  footerDeliveryNotice: z.string(),
  footerValuesTitle: z.string(),
  footerValue1: z.string(),
  footerValue2: z.string(),
  footerValue3: z.string(),
  footerValue4: z.string(),
  footerValue5: z.string(),
  footerArleneChannels: z.string(),
  footerChannelsSubtitle: z.string(),
  footerDreamText: z.string(),
  storyTitle: z.string(),
  storySubtitle: z.string(),
  storyParagraph1: z.string(),
  storyParagraph2: z.string(),
  storyParagraph3: z.string(),
  storyParagraph4: z.string(),
});

export const businessSettingsSchema = z.object({
  brandName: z.string().trim().min(2).optional(),
  whatsappNumber: z.string().trim().regex(/^\d{8,20}$/).optional(),
  instagramUrl: z.string().trim().url().optional().nullable(),
  instagramUser: z.string().trim().optional().nullable(),
  address: z.string().trim().optional().nullable(),
  deliveryNotice: z.string().trim().optional().nullable(),
});
