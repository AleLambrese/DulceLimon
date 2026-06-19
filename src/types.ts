export interface Category {
  id: string;
  name: string;
  description: string;
}

export type ProductCategory = string;

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  isFitness: boolean;
  onDemandOnly?: boolean; // Se cotiza de manera personalizada
  sizes?: string[]; // ej: ['16cm', '18cm', '20cm', '25cm', '28cm']
  prices?: number[]; // ej: [30000, 38000, 45000, 50000, 60000]
  priceText?: string; // ej: "Costo por porción / complejidad del decorado" o "$30gr (A partir de 6u)"
  image?: string;
  optionsLabel?: string; // ej: "Rellenos", "Sabores", etc.
  options?: string[]; // Opciones de sabor, etc.
  minimumQuantity?: number; // ej: 6 para conitos, 12 para alfajores de maicena
}

export interface CartItem {
  id: string; // único en el carrito
  productId: string;
  name: string;
  category: ProductCategory;
  isFitness: boolean;
  size?: string;
  price: number;
  quantity: number;
  selectedOption?: string;
  decoracionPersonalizada?: string;
}

export interface CustomCakeOrder {
  id: string;
  size: string; // 16cm, 20cm, 25cm, 26cm, 28cm
  bizcochuelo: string; // Vainilla, Chocolate
  fillings: string[]; // de 1 a 2 rellenos elegidos
  additions: string[]; // adicionales (Cereza, Frutos Rojos, Frutilla, o gratis como Durazno, Merengue...)
  decoracion: string; // Pasta Vallina, Crema Chantilly, etc.
  observaciones?: string;
  price: number;
  quantity: number;
}

export interface MainOrderInfo {
  customerName: string;
  deliveryMethod: 'delivery' | 'pickup';
  deliveryAddress?: string;
  deliveryDate: string;
  deliveryTime: string;
  paymentMethod?: string;
  orderNotes?: string;
}

export interface LandingTexts {
  tagline: string;
  titlePart1: string;
  titleArtesanal: string;
  titlePart2: string;
  titleSaludable: string;
  titlePart3: string;
  heroSubtitle: string;
  heroWelcomeTitle: string;
  heroWelcomeQuote: string;

  footerAboutText: string;
  footerAddress: string;
  footerDeliveryNotice: string;
  footerValuesTitle: string;
  footerValue1: string;
  footerValue2: string;
  footerValue3: string;
  footerValue4: string;
  footerValue5: string;
  footerArleneChannels: string;
  footerChannelsSubtitle: string;
  footerDreamText: string;

  storyTitle: string;
  storySubtitle: string;
  storyParagraph1: string;
  storyParagraph2: string;
  storyParagraph3: string;
  storyParagraph4: string;
}

export interface BusinessSettings {
  brandName: string;
  whatsappNumber: string;
  instagramUrl?: string | null;
  instagramUser?: string | null;
  address?: string | null;
  deliveryNotice?: string | null;
}
