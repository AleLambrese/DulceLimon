import fs from 'fs';
import path from 'path';
import { ILandingTextsRepository } from '../../domain/interfaces/ILandingTextsRepository';
import { LandingTexts } from '../../../src/types';

export class JsonFileLandingTextsRepository implements ILandingTextsRepository {
  private dbDir: string;
  private filePath: string;
  private defaultLandingTexts: LandingTexts = {
    tagline: 'Pastelería 100% Personalizada en Godoy Cruz',
    titlePart1: 'El sabor de lo',
    titleArtesanal: 'artesanal',
    titlePart2: 'y lo',
    titleSaludable: 'saludable',
    titlePart3: 'en un solo lugar',
    heroSubtitle: 'Navegá nuestro catálogo inteligente, personalizá tu torta de cumpleaños, elegí tus sabores favoritos y armá tu pedido al instante para enviármelo directo por WhatsApp 📲. Sin registros confusos, de manera humana y amable.',
    heroWelcomeTitle: '¡Bienvenidos! 💛',
    heroWelcomeQuote: '"Unimos la pastelería clásica tradicional con nuestra línea fitness saludable para que nadie se quede afuera."',
    
    footerAboutText: 'Nacimos en Mendoza en 2020 con los alfajores de maicena tradicionales más ricos y hoy crecemos para entregarte también opciones saludables. Creemos que la cocina artesanal genera un impacto positivo en cada merienda compartida.',
    footerAddress: 'Godoy Cruz, Mendoza, Argentina.',
    footerDeliveryNotice: 'Pedidos realizados con 48hs hábiles de anticipación.',
    footerValuesTitle: 'Nuestros Valores',
    footerValue1: '• Cocina 100% Artesanal',
    footerValue2: '• Línea Fitness Inclusivo 🍎',
    footerValue3: '• Trato Amable y Humano',
    footerValue4: '• Empatía y Máxima Predisposición',
    footerValue5: '• Pasión en cada batido 💛',
    footerArleneChannels: 'Arlene Lucero · Canales de Venta',
    footerChannelsSubtitle: 'Todo nuestro trabajo se apoya en WhatsApp e Instagram. ¿Querés cotizar un evento especial? ¡Escribinos!',
    footerDreamText: 'El gran sueño a 2 años: El local propio de Dulce Limón',
    
    storyTitle: 'Dulce Limón',
    storySubtitle: 'Nuestra historia, por Arlene Lucero',
    storyParagraph1: '¡Hola! Soy Arlene. Mi hermoso proyecto nació en el año 2020 por una imperiosa necesidad económica familiar. Al principio, era solo una forma de subsistir día a día. Empecé cocinando lo más básico que sabía hacer: unos tradicionales alfajores de maicena caseros y unas pastafrolas de membrillo.',
    storyParagraph2: 'Sin embargo, con cada batido y cada horneada, descubrí una pasión por la pastelería que no sabía que tenía dentro mío. Dulce Limón empezó a crecer no solo gracias a mi esfuerzo, sino a los increíbles desafíos que mis propios clientes en Mendoza me iban proponiendo día tras día: Arlene, ¿te animás a hacerme una torta temática de Florky?, Arlene, ¿tenés opciones para cuidarme pero poder compartir el postre en familia?.',
    storyParagraph3: 'Así fue como forjamos nuestro gran diferencial: unimos la dulzura tradicional artesanal con nuestra novedosa Línea Fitness Saludable (libre de azúcares refinados, baja en carbohidratos, inclusiva para todos). Buscamos que todos puedan compartir momentos mágicos, sin importar cómo se cuiden.',
    storyParagraph4: 'Hoy, Dulce Limón es mi proyecto de vida y donde pongo toda mi alma y energía. ¡Mi gran sueño es tener el local físico propio en Mendoza muy pronto! Gracias por confiar, por ser parte y por permitirme endulzar tu vida con la predisposición y el amor sincero que le pongo a cada preparación 💛.'
  };

  constructor() {
    this.dbDir = path.join(process.cwd(), 'server', 'db', 'data');
    this.filePath = path.join(this.dbDir, 'landing_texts.json');
    this.ensureDbDir();
  }

  private ensureDbDir(): void {
    if (!fs.existsSync(this.dbDir)) {
      fs.mkdirSync(this.dbDir, { recursive: true });
    }
  }

  private saveSync(texts: LandingTexts): void {
    this.ensureDbDir();
    const tempPath = `${this.filePath}.tmp`;
    fs.writeFileSync(tempPath, JSON.stringify(texts, null, 2), 'utf-8');
    fs.renameSync(tempPath, this.filePath);
  }

  async get(): Promise<LandingTexts> {
    this.ensureDbDir();
    if (!fs.existsSync(this.filePath)) {
      this.saveSync(this.defaultLandingTexts);
      return this.defaultLandingTexts;
    }
    try {
      const data = fs.readFileSync(this.filePath, 'utf-8');
      const parsed = JSON.parse(data);
      return { ...this.defaultLandingTexts, ...parsed };
    } catch (err) {
      console.error('[Clean Arch] Error reading landing texts file, returning defaults:', err);
      return this.defaultLandingTexts;
    }
  }

  async update(texts: LandingTexts): Promise<LandingTexts> {
    const current = await this.get();
    const updated = {
      ...current,
      ...texts
    };
    this.saveSync(updated);
    return updated;
  }
}
