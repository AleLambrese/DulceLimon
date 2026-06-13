import React from 'react';
import { Sparkles, ArrowRight, Heart, Star, Flame, Dumbbell, ShieldCheck, Smile } from 'lucide-react';
import { motion } from 'motion/react';
import Logo from './Logo';
import { LandingTexts } from '../types';

interface HeroProps {
  landingTexts: LandingTexts;
  onScrollToCatalog: () => void;
  onScrollToCakeBuilder: () => void;
  onChangeFitness: (fit: boolean) => void;
}

export default function Hero({ landingTexts, onScrollToCatalog, onScrollToCakeBuilder, onChangeFitness }: HeroProps) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-rose-50/40 via-white to-slate-50/50 py-12 sm:py-16">
      
      {/* Decorative Orbs resembling lemons/pastry swirls */}
      <div className="absolute top-10 left-1/2 -z-10 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-[#dfff3d]/20 blur-3xl" />
      <div className="absolute right-0 top-1/4 -z-10 h-[250px] w-[250px] rounded-full bg-[#ff0063]/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid: Info + Graphic Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Tagline */}
            <div className="inline-flex items-center gap-1.5 rounded-full bg-rose-100/80 px-3.5 py-1.5 text-xs font-semibold text-[#ff0063]">
              <Sparkles className="w-3.5 h-3.5 fill-[#ff0063]" />
              {landingTexts.tagline}
            </div>

            {/* Display Title */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
              {landingTexts.titlePart1} <br />
              <span className="text-[#ff0063] relative inline-block">
                {landingTexts.titleArtesanal}
                <span className="absolute left-0 bottom-1 h-3 w-full bg-[#dfff3d]/50 -z-10 rounded-full" />
              </span>{' '}
              {landingTexts.titlePart2}{' '}
              <span className="text-green-600 relative inline-block">
                {landingTexts.titleSaludable}
                <span className="absolute left-0 bottom-1 h-3 w-full bg-[#cee9be]/60 -z-10 rounded-full" />
              </span>{' '}
              {landingTexts.titlePart3}
            </h1>

            {/* Subtitle */}
            <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 font-sans font-light whitespace-pre-line">
              {landingTexts.heroSubtitle}
            </p>

            {/* Quick action buttons */}
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <button
                onClick={onScrollToCatalog}
                className="group flex items-center justify-center gap-2 rounded-2xl bg-[#ff0063] hover:bg-[#ff0063]/90 text-white px-6 py-3.5 text-sm font-bold shadow-lg shadow-rose-100 hover:shadow-rose-200 transition cursor-pointer"
                id="hero-btn-catalog"
              >
                Ver Catálogo Dulce
                <ArrowRight className="w-4 h-4 transition duration-300 group-hover:translate-x-1" />
              </button>
              
              <button
                onClick={onScrollToCakeBuilder}
                className="flex items-center justify-center gap-2 rounded-2xl bg-white border border-rose-200 text-[#ff0063] hover:bg-rose-50/50 px-6 py-3.5 text-sm font-bold transition cursor-pointer"
                id="hero-btn-builder"
              >
                🎂 Armar Torta Personalizada
              </button>
            </div>

            {/* Small Brand Pillars */}
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white shadow-sm border border-slate-100 p-2.5 rounded-xl">
                <Heart className="w-4 h-4 text-[#ff0063] fill-[#ff0063]" />
                Hecho con Amor
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white shadow-sm border border-slate-100 p-2.5 rounded-xl">
                <Dumbbell className="w-4 h-4 text-green-600" />
                Línea Fitness
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white shadow-sm border border-slate-100 p-2.5 rounded-xl">
                <ShieldCheck className="w-4 h-4 text-amber-500 fill-amber-100" />
                Súper Confiable
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white shadow-sm border border-slate-100 p-2.5 rounded-xl" title="Trato amable, personalizado y lleno de buena onda">
                <Smile className="w-4 h-4 text-yellow-500" />
                Gran Buena Onda
              </div>
            </div>

          </div>

          {/* Right Section: Large Visual Display Banner */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-[380px] sm:max-w-md w-full">
              
              {/* Main Decorative frame with brand pink and yellow */}
              <div className="absolute -inset-2.5 rounded-[40px] bg-gradient-to-tr from-[#dfff3d] via-[#ff0063] to-[#cee9be] opacity-90 blur-sm -rotate-3" />
              
              {/* App Image Card mimicking the phone mockup but beautiful */}
              <div className="relative rounded-[36px] bg-white p-5 border border-slate-100 shadow-2xl flex flex-col items-center">
                
                {/* Brand Circle Badge with the official handdrawn logo */}
                <div className="relative transform -translate-y-9 group transition duration-300 hover:scale-105">
                  <div className="absolute inset-0 bg-[#dfff3d] rounded-full animate-ping opacity-25 pointer-events-none" />
                  <Logo size="xl" className="shadow-lg" />
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-white text-[9px] font-mono font-bold text-stone-700 px-2 py-0.5 rounded-full border border-pink-100 shadow-sm leading-none whitespace-nowrap">
                    Mendoza
                  </div>
                </div>

                <div className="text-center w-full -mt-4 space-y-4">
                  <h3 className="font-serif text-2xl font-black text-[#ff0063] leading-tight">
                    {landingTexts.heroWelcomeTitle}
                  </h3>
                  <p className="text-xs text-slate-500 max-w-xs mx-auto italic whitespace-pre-wrap">
                    {landingTexts.heroWelcomeQuote}
                  </p>

                  {/* Interactive Toggle Pill on the visual card */}
                  <div className="bg-slate-50 p-2 rounded-2xl border border-rose-50 flex items-center justify-between gap-2 max-w-xs mx-auto">
                    <span className="text-xs text-slate-500 font-medium pl-2 text-left">Filtro rápido:</span>
                    <div className="flex gap-1.5">
                      <button
                        onClick={() => onChangeFitness(false)}
                        className="text-[11px] font-bold py-1 px-2.5 rounded-xl transition cursor-pointer"
                        style={{
                          backgroundColor: '#ff056c',
                          color: '#fff'
                        }}
                      >
                        Tradicional 🍰
                      </button>
                      <button
                        onClick={() => onChangeFitness(true)}
                        className="text-[11px] font-bold py-1 px-2.5 rounded-xl transition cursor-pointer"
                        style={{
                          backgroundColor: '#cee9be',
                          color: '#1e3a1e'
                        }}
                      >
                        Fitness 🌱
                      </button>
                    </div>
                  </div>

                  {/* Trust Banner */}
                  <div className="flex items-center justify-center gap-3 pt-3 border-t border-slate-100 text-xs text-slate-500 font-mono">
                    <span className="flex items-center gap-1 text-[#ff0063] font-bold">
                      <span className="inline-block w-2 h-2 rounded-full bg-[#ff0063] animate-pulse" />
                      Artesanal
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-green-700 font-bold">
                      🍏 Saludable
                    </span>
                    <span>•</span>
                    <span className="text-amber-600 font-bold">100% Voluntad</span>
                  </div>

                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
