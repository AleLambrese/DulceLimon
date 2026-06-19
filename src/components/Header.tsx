import React from 'react';
import { BusinessSettings } from '../types';
import { Heart, BookOpen, Clock, MapPin, Leaf } from 'lucide-react';
import Logo from './Logo';

interface HeaderProps {
  onScrollToCatalog: () => void;
  onScrollToCakeBuilder: () => void;
  onScrollToCart: () => void;
  totalCartItems: number;
  isFitnessMode: boolean;
  onToggleFitnessMode: () => void;
  onOpenStory: () => void;
  onOpenAdmin: () => void;
  settings: BusinessSettings;
}

export default function Header({
  onScrollToCatalog,
  onScrollToCakeBuilder,
  onScrollToCart,
  totalCartItems,
  isFitnessMode,
  onToggleFitnessMode,
  onOpenStory,
  onOpenAdmin,
  settings
}: HeaderProps) {
  return (
    <>
      {/* Top Banner with Micro Info - static with generous vertical room so it never clips */}
      <div className="bg-[#ff0063] text-white py-3.5 px-4 text-center text-xs font-semibold tracking-wide border-b border-rose-600">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-1.5 md:gap-3 font-mono leading-relaxed">
          <span className="flex items-center justify-center gap-1 text-[11px] sm:text-xs">
            <Clock className="w-3.5 h-3.5 text-[#dfff3d]" />
            Pedidos 100% Personalizados con anticipación
          </span>
          <span className="flex items-center justify-center gap-1 text-[11px] sm:text-xs">
            <MapPin className="w-3.5 h-3.5 text-[#dfff3d]" />
            Envíos a domicilio · Godoy Cruz, Mendoza
          </span>
          <span className="flex items-center justify-center gap-1 text-[11px] sm:text-xs">
            <Heart className="w-3.5 h-3.5 text-[#dfff3d] fill-[#dfff3d]" />
            WhatsApp: {settings.whatsappNumber.replace(/^549/, '')}
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-40 w-full border-b border-rose-100 bg-white/95 backdrop-blur-md transition-shadow hover:shadow-sm">

      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 py-3.5">
        <div className="flex justify-between items-center gap-1.5">
          {/* Logo Brand Title with Cute Yellow/Pink Styling */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="relative group cursor-pointer shrink-0" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#dfff3d] to-[#ff0063] opacity-75 blur-sm transition duration-300 group-hover:opacity-100"></div>
              <Logo size="sm" className="sm:hidden relative shadow-md" />
              <Logo size="md" className="hidden sm:block relative shadow-md" />
            </div>
            <div className="min-w-0">
              <h1 className="font-serif text-lg sm:text-2xl font-black tracking-tight text-[#ff0063] leading-none flex items-center gap-0.5 truncate">
                Dulce Limón 
                <span className="text-yellow-400">💛</span>
              </h1>
              <p className="text-[10px] sm:text-xs text-slate-500 font-medium truncate">por Arlene Lucero</p>
            </div>
          </div>

          {/* Nav Buttons & Action Menu */}
          <nav className="hidden lg:flex items-center gap-6">
            <button
              onClick={onScrollToCatalog}
              className="text-slate-600 hover:text-[#ff0063] font-medium transition cursor-pointer text-sm"
              id="btn-nav-catalogo"
            >
              Catálogo Inteligente
            </button>
            <button
              onClick={onScrollToCakeBuilder}
              className="text-slate-600 hover:text-[#ff0063] font-medium transition cursor-pointer text-sm"
              id="btn-nav-custom-cake"
            >
              Torta de Cumpleaños Florky 🎂
            </button>
            <button
              onClick={onOpenStory}
              className="text-slate-600 hover:text-[#ff0063] font-medium transition cursor-pointer text-sm flex items-center gap-1"
              id="btn-nav-story"
            >
              <BookOpen className="w-4 h-4 text-amber-500" />
              Nuestra Historia
            </button>
            <button
              onClick={onOpenAdmin}
              className="text-[#ff0063] hover:text-white border border-[#ff0063]/30 hover:bg-[#ff0063] font-bold py-1 px-3 rounded-xl transition cursor-pointer text-xs flex items-center gap-1 bg-rose-50"
              id="btn-nav-admin"
              title="Dashboard de Gestión"
            >
              🔑 Panel de Control
            </button>
          </nav>

          {/* Right Actions & Cart & Fitness Mode Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            {/* Elegant Fitness Switch Button */}
            <button
              onClick={onToggleFitnessMode}
              className="flex items-center gap-1.5 py-1.5 px-2.5 sm:px-3 rounded-full border text-xs sm:text-sm font-semibold transition cursor-pointer"
              style={{
                backgroundColor: isFitnessMode ? 'rgba(206, 233, 190, 0.4)' : '#fff',
                borderColor: isFitnessMode ? '#cee9be' : '#e2e8f0',
                color: isFitnessMode ? '#1e3a1e' : '#64748b'
              }}
              title="Filtrar solo opciones fitness saludables"
              id="toggle-fitness"
            >
              <Leaf className={`w-3.5 h-3.5 ${isFitnessMode ? 'text-green-600 fill-green-500' : 'text-slate-400'}`} />
              <span className="hidden sm:inline">Línea Fitness</span>
              <span className="hidden md:inline-block text-[9px] bg-green-100 text-green-800 px-1.5 py-0.5 rounded-full font-mono font-bold">PRO</span>
            </button>

            {/* Shopping Cart Trigger Icon */}
            <button
              onClick={onScrollToCart}
              className="relative p-2 sm:p-2.5 rounded-full bg-rose-50 text-[#ff0063] hover:bg-rose-100 transition duration-300 cursor-pointer"
              aria-label="Ver carrito"
              id="btn-header-cart"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-5.5 sm:w-5.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {totalCartItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#ff0063] text-white text-[10px] font-bold font-mono h-4 w-4 sm:h-5 sm:w-5 rounded-full flex items-center justify-center ring-2 ring-white">
                  {totalCartItems}
                </span>
              )}
            </button>

            {/* Mobile Story Trigger Icon */}
            <button
              onClick={onOpenStory}
              className="lg:hidden p-2 sm:p-2.5 rounded-full text-slate-500 hover:text-slate-800 transition cursor-pointer"
              title="Ver Historia"
              id="btn-header-mobile-story"
            >
              <BookOpen className="w-5 h-5 sm:w-5.5 sm:w-5.5" />
            </button>
          </div>
        </div>
      </div>
    </header>
    </>
  );
}
