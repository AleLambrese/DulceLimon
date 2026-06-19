import React, { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CatalogSection from './components/CatalogSection';
import CustomCakeBuilder from './components/CustomCakeBuilder';
import OrderCart from './components/OrderCart';
import Logo from './components/Logo';
import AdminPanel from './components/AdminPanel';
import { Category, Product, CartItem, CustomCakeOrder, LandingTexts, BusinessSettings } from './types';
import { API_BASE } from './config';
import { 
  Instagram, MessageCircle, Heart, Star, MapPin, Sparkles, 
  Clock, Globe, Settings, Sliders 
} from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [landingTexts, setLandingTexts] = useState<LandingTexts | null>(null);
  const [businessSettings, setBusinessSettings] = useState<BusinessSettings | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [customCakes, setCustomCakes] = useState<CustomCakeOrder[]>([]);
  const [isFitnessMode, setIsFitnessMode] = useState(false);
  const [isStoryOpen, setIsStoryOpen] = useState(false);

  // Background Data Hydrator
  const refreshData = async () => {
    try {
      const [resProd, resCat, resTexts, resSettings] = await Promise.all([
        fetch(`${API_BASE}/api/products`),
        fetch(`${API_BASE}/api/categories`),
        fetch(`${API_BASE}/api/landing-texts`),
        fetch(`${API_BASE}/api/settings`)
      ]);
      if (resProd.ok && resCat.ok && resTexts.ok && resSettings.ok) {
        const dataProd = await resProd.json();
        const dataCat = await resCat.json();
        const dataTexts = await resTexts.json();
        const dataSettings = await resSettings.json();
        setProducts(dataProd);
        setCategories(dataCat);
        setLandingTexts(dataTexts);
        setBusinessSettings(dataSettings);
      } else {
        console.error('No se pudo hidratar los datos de pastelería.');
      }
    } catch (err) {
      console.error('Error al conectar con la base de datos de Dulce Limón:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  // References to scroll targets
  const catalogRef = useRef<HTMLDivElement>(null);
  const cakeBuilderRef = useRef<HTMLDivElement>(null);
  const cartRef = useRef<HTMLDivElement>(null);

  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Cart operations
  const handleAddToCart = (newItem: Omit<CartItem, 'id'>) => {
    setCartItems((prevItems) => {
      // Find matches of same productId, size and choice options to merge!
      const existingIdx = prevItems.findIndex(
        (item) =>
          item.productId === newItem.productId &&
          item.size === newItem.size &&
          item.selectedOption === newItem.selectedOption
      );

      if (existingIdx > -1) {
        const updated = [...prevItems];
        const prevItem = updated[existingIdx];
        const newQty = prevItem.quantity + newItem.quantity;
        // recalculate price based on unit price
        const unitPrice = prevItem.price / prevItem.quantity;
        updated[existingIdx] = {
          ...prevItem,
          quantity: newQty,
          price: unitPrice * newQty,
        };
        return updated;
      } else {
        return [
          ...prevItems,
          {
            ...newItem,
            id: `item-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          },
        ];
      }
    });
  };

  const handleUpdateCartItemQty = (id: string, newQty: number) => {
    setCartItems((prevItems) =>
      prevItems.map((item) => {
        if (item.id === id) {
          const unitPrice = item.price / item.quantity;
          return {
            ...item,
            quantity: newQty,
            price: unitPrice * newQty,
          };
        }
        return item;
      })
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
    setCustomCakes([]);
  };

  // Custom Cakes operations
  const handleAddCustomCake = (cake: Omit<CustomCakeOrder, 'id'>) => {
    setCustomCakes((prevCakes) => [
      ...prevCakes,
      {
        ...cake,
        id: `cake-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      },
    ]);
  };

  const handleRemoveCustomCake = (id: string) => {
    setCustomCakes((prev) => prev.filter((cake) => cake.id !== id));
  };

  const handleUpdateCustomCakeQty = (id: string, newQty: number) => {
    setCustomCakes((prevCakes) =>
      prevCakes.map((cake) => {
        if (cake.id === id) {
          const unitPrice = cake.price / cake.quantity;
          return {
            ...cake,
            quantity: newQty,
            price: unitPrice * newQty,
          };
        }
        return cake;
      })
    );
  };

  const totalCartCount =
    cartItems.reduce((acc, curr) => acc + curr.quantity, 0) +
    customCakes.reduce((acc, curr) => acc + curr.quantity, 0);

  const DEFAULT_TEXTS: LandingTexts = {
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

  const t = landingTexts || DEFAULT_TEXTS;
  const DEFAULT_SETTINGS: BusinessSettings = {
    brandName: 'Dulce Limon',
    whatsappNumber: '5492615332771',
    instagramUrl: 'https://www.instagram.com/dulcelimon____',
    instagramUser: '@dulcelimon____',
    address: 'Godoy Cruz, Mendoza, Argentina.',
    deliveryNotice: 'Pedidos realizados con 48hs habiles de anticipacion.',
  };
  const settings = businessSettings || DEFAULT_SETTINGS;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans overflow-x-hidden">
      
      {/* Header Sticky */}
      <Header
        onScrollToCatalog={() => scrollTo(catalogRef)}
        onScrollToCakeBuilder={() => scrollTo(cakeBuilderRef)}
        onScrollToCart={() => scrollTo(cartRef)}
        totalCartItems={totalCartCount}
        isFitnessMode={isFitnessMode}
        onToggleFitnessMode={() => setIsFitnessMode(!isFitnessMode)}
        onOpenStory={() => setIsStoryOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        settings={settings}
      />

      {/* Main Core Viewport */}
      <main className="flex-grow space-y-12 pb-16">
        
        {/* Hero Welcome */}
        <Hero
          landingTexts={t}
          onScrollToCatalog={() => scrollTo(catalogRef)}
          onScrollToCakeBuilder={() => scrollTo(cakeBuilderRef)}
          onChangeFitness={(fit) => {
            setIsFitnessMode(fit);
            scrollTo(catalogRef);
          }}
        />

        {/* Intelligent Catalog Grid Anchor */}
        <div ref={catalogRef} className="scroll-mt-24">
          {isLoading ? (
            <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-4">
              <div className="relative inline-block w-12 h-12">
                <div className="absolute inset-0 rounded-full border-4 border-rose-100"></div>
                <div className="absolute inset-0 rounded-full border-4 border-[#ff0063] border-t-transparent animate-spin"></div>
              </div>
              <p className="text-xs text-slate-400 font-mono">Batiendo la crema y cargando recetas...</p>
            </div>
          ) : (
            <CatalogSection
              products={products}
              categories={categories}
              onAddToCart={handleAddToCart}
              isFitnessOnly={isFitnessMode}
              onSetFitnessOnly={setIsFitnessMode}
              settings={settings}
            />
          )}
        </div>

        {/* Custom Birthday Cake Builder Anchor */}
        <div ref={cakeBuilderRef} className="scroll-mt-24 px-4 sm:px-6 lg:px-8">
          <CustomCakeBuilder onAddCustomCake={handleAddCustomCake} />
        </div>

        {/* Shopping Cart Drawer Section Anchor */}
        <div ref={cartRef} className="scroll-mt-24 px-4 sm:px-6 lg:px-8">
          <OrderCart
            cartItems={cartItems}
            customCakes={customCakes}
            onRemoveItem={handleRemoveCartItem}
            onRemoveCustomCake={handleRemoveCustomCake}
            onClearCart={handleClearCart}
            onUpdateCartItemQty={handleUpdateCartItemQty}
            onUpdateCustomCakeQty={handleUpdateCustomCakeQty}
            settings={settings}
          />
        </div>

      </main>

      {/* Sweet Footer representing dreams & contact information */}
      <footer className="bg-slate-950 text-slate-300 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8">
          
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <Logo size="sm" className="border-2 border-white rounded-full overflow-hidden" />
              <span className="font-serif text-xl font-bold tracking-tight text-white leading-none">
                Dulce Limón 🍋
              </span>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed font-sans max-w-sm">
              {t.footerAboutText}
            </p>

            <div className="text-xs space-y-1.5 font-mono text-slate-500">
              <div className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#ff0063]" /> {t.footerAddress}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-yellow-400" /> {t.footerDeliveryNotice}
              </div>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3 text-xs font-sans">
            <h4 className="text-white font-bold uppercase tracking-wider text-[11px] font-mono">
              {t.footerValuesTitle}
            </h4>
            <ul className="space-y-1.5 text-slate-400">
              <li>{t.footerValue1}</li>
              <li>{t.footerValue2}</li>
              <li>{t.footerValue3}</li>
              <li>{t.footerValue4}</li>
              <li>{t.footerValue5}</li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h4 className="text-white font-bold uppercase tracking-wider text-[11px] font-mono text-left md:text-right">
              {t.footerArleneChannels}
            </h4>
            
            <p className="text-slate-400 text-xs leading-relaxed text-left md:text-right">
              {t.footerChannelsSubtitle}
            </p>

            <div className="flex flex-wrap md:justify-end gap-3.5">
              <a
                href={settings.instagramUrl || 'https://www.instagram.com/dulcelimon____'}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 rounded-xl bg-slate-900 border border-slate-800 px-3.5 py-2 text-xs font-semibold text-[#ff0063] hover:bg-slate-800 transition"
              >
                <Instagram className="w-4 h-4" />
                {settings.instagramUser || '@dulcelimon____'}
              </a>
              <a
                href={`https://wa.me/${settings.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 rounded-xl bg-emerald-950/40 border border-emerald-800 px-3.5 py-2 text-xs font-semibold text-emerald-400 hover:bg-emerald-950/80 transition"
              >
                <MessageCircle className="w-4 h-4 fill-emerald-400 text-emerald-950" />
                Escribile a Arlene
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Dream details */}
        <div className="mt-12 pt-8 border-t border-slate-900 text-center text-xs text-slate-600 font-mono">
          <div className="flex items-center justify-center gap-1 max-w-sm mx-auto mb-2">
            <span>{t.footerDreamText}</span>
            <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 mt-3 text-slate-500 font-sans">
            <span>&copy; {new Date().getFullYear()} Dulce Limón Mendoza. Todos los derechos reservados.</span>
            <div className="flex items-center gap-1.5 text-xs text-slate-500 font-sans">
              <span>Powered by</span>
              <a
                href="https://www.lambexia.com/"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-1 bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-sky-500/40 px-2.5 py-1 rounded-full text-sky-400 font-semibold transition-all duration-300 hover:shadow-[0_0_15px_rgba(56,189,248,0.2)]"
              >
                <svg className="w-4.5 h-4.5 inline-block align-middle transition-transform duration-300 group-hover:scale-110" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="lambexia-footer-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00d2ff" />
                      <stop offset="50%" stopColor="#0066ff" />
                      <stop offset="100%" stopColor="#9b51e0" />
                    </linearGradient>
                  </defs>
                  {/* Clean geometric vector recreation of LambexIA's LX logo */}
                  <path d="M18 26H27V73H40V68H27V26H18V26Z" fill="url(#lambexia-footer-grad)" />
                  <path d="M35 34L79 73H90L46 34H35Z" fill="url(#lambexia-footer-grad)" />
                  <path d="M82 26L48 60H36L71 26H82Z" fill="url(#lambexia-footer-grad)" />
                  <path d="M35 73L43 62L51 73H44L43 67L42 73H35Z" fill="url(#lambexia-footer-grad)" />
                </svg>
                <span className="bg-gradient-to-r from-sky-400 via-blue-400 to-purple-400 bg-clip-text text-transparent group-hover:from-sky-300 group-hover:to-purple-300 font-extrabold tracking-tight transition duration-300">
                  LambexIA
                </span>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Backstory Modal Formed elegantly with brand colors and centered correctly */}
      {isStoryOpen && (
        <div
          onClick={() => setIsStoryOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4 sm:p-6 md:p-8 backdrop-blur-sm cursor-pointer animate-fade-in"
        >
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.98 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl max-h-[85vh] flex flex-col rounded-3xl bg-white shadow-2xl border-4 border-[#dfff3d] cursor-default overflow-hidden"
          >
            {/* Fixed Header */}
            <div className="flex justify-between items-center p-5 sm:p-6 border-b border-rose-100 bg-white shrink-0">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🍰</span>
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-black text-[#ff0063] leading-none mb-1">{t.storyTitle}</h3>
                  <p className="text-xs text-slate-500 font-medium">{t.storySubtitle}</p>
                </div>
              </div>
              <button
                onClick={() => setIsStoryOpen(false)}
                className="rounded-full w-8 h-8 flex items-center justify-center bg-slate-50 border border-slate-200 hover:bg-rose-50 text-slate-400 hover:text-[#ff0063] font-bold transition-all duration-200 cursor-pointer shadow-sm shrink-0"
                id="btn-close-story-modal"
                title="Cerrar"
              >
                ✕
              </button>
            </div>

            {/* Scrollable Content Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4 text-sm text-slate-600 leading-relaxed font-sans text-left">
              <p className="whitespace-pre-line">{t.storyParagraph1}</p>
              <p className="whitespace-pre-line">{t.storyParagraph2}</p>
              <div className="bg-[#cee9be]/25 p-4 rounded-2xl border border-[#cee9be]/60 text-stone-800 whitespace-pre-line">
                {t.storyParagraph3}
              </div>
              <p className="whitespace-pre-line select-none">{t.storyParagraph4}</p>
            </div>

            {/* Fixed Footer */}
            <div className="p-5 sm:p-6 border-t border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href={settings.instagramUrl || 'https://www.instagram.com/dulcelimon____'}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-rose-200 bg-white py-2.5 text-xs font-semibold text-[#ff0063] hover:bg-rose-50 transition"
              >
                <Instagram className="w-4 h-4" />
                Seguinos en Instagram
              </a>
              <button
                onClick={() => {
                  setIsStoryOpen(false);
                  scrollTo(catalogRef);
                }}
                className="flex-1 rounded-xl bg-[#ff0063] text-white py-2.5 text-xs font-bold hover:shadow-lg hover:shadow-rose-100 transition cursor-pointer"
                id="btn-story-explore"
              >
                ¡Ver Catálogo Completo!
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Admin Panel Modal Overlay */}
      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        categories={categories}
        products={products}
        onRefreshData={refreshData}
      />

      {/* Floating Administrators Key FAB */}
      <button
        onClick={() => setIsAdminOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-slate-900 border border-slate-700 text-[#dfff3d] hover:bg-[#ff0063] hover:text-white hover:scale-105 active:scale-95 shadow-xl hover:shadow-2xl hover:shadow-rose-500/20 w-12 h-12 rounded-full flex items-center justify-center transition duration-300 cursor-pointer group"
        title="Ingresar a la administracion del catalogo"
        id="btn-floating-admin"
      >
        <span className="font-bold text-base select-none leading-none group-hover:hidden">🔑</span>
        <Settings className="w-5 h-5 hidden group-hover:block animate-spin-slow text-white" />
      </button>

    </div>
  );
}
