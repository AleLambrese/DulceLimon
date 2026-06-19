import React, { useState } from 'react';
import { Product, CartItem, BusinessSettings } from '../types';
import { Heart, Plus, Check, Leaf, ShoppingBag, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProductCardProps {
  key?: string | number;
  product: Product;
  onAddToCart: (item: Omit<CartItem, 'id'>) => void;
  settings: BusinessSettings;
}

export default function ProductCard({ product, onAddToCart, settings }: ProductCardProps) {
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(product.options ? product.options[0] : undefined);
  const [justAdded, setJustAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const hasSizes = product.sizes && product.sizes.length > 0;
  const currentSize = hasSizes ? product.sizes![selectedSizeIndex] : undefined;
  
  const currentPrice = (() => {
    if (product.prices && product.prices.length > 0) {
      return product.prices[selectedSizeIndex];
    }
    if (product.priceText) {
      const cleanStr = product.priceText.replace(/\./g, '').replace(/,/g, '');
      const match = cleanStr.match(/\d+/);
      if (match) {
        return parseInt(match[0], 10);
      }
    }
    return 0;
  })();

  const isNumericPrice = (() => {
    if (product.prices && product.prices.length > 0) return true;
    if (!product.priceText) return false;
    const clean = product.priceText.replace(/[\$\.\s,]/g, '');
    return /^\d+$/.test(clean);
  })();

  const handleAdd = () => {
    onAddToCart({
      productId: product.id,
      name: product.name,
      category: product.category,
      isFitness: product.isFitness,
      size: currentSize,
      price: currentPrice * quantity,
      quantity: quantity,
      selectedOption: selectedOption,
    });

    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
    }, 1800);
  };

  return (
    <div
      id={`product-card-${product.id}`}
      className="group relative flex flex-col justify-between rounded-3xl bg-white border border-rose-100/70 p-4 transition-all duration-300 hover:shadow-xl hover:shadow-rose-100/50 hover:border-rose-200"
    >
      <div>
        {/* Product Visual Container */}
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-rose-50 border border-rose-100/20">
          <img
            src={product.image || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=600'}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />

          {/* Dual Traditional vs Fitness Badge */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1">
            {product.isFitness ? (
              <span className="flex items-center gap-1 rounded-lg bg-green-500/90 text-white text-[11px] font-bold px-2.5 py-1 backdrop-blur-sm tracking-wide shadow-sm">
                <Leaf className="w-3 h-3 fill-white" />
                LÍNEA FITNESS
              </span>
            ) : (
              <span className="flex items-center gap-1 rounded-lg bg-[#ff0063]/90 text-white text-[11px] font-bold px-2.5 py-1 backdrop-blur-sm tracking-wide shadow-sm">
                🧁 TRADICIONAL
              </span>
            )}

            {product.onDemandOnly && (
              <span className="rounded-lg bg-indigo-600/90 text-white text-[10px] font-bold px-2 py-0.5 tracking-wider shadow-sm">
                PERSONALIZABLE
              </span>
            )}
          </div>
        </div>

        {/* Content Details */}
        <div className="mt-4 space-y-2">
          <div className="flex justify-between items-start gap-1">
            <h3 className="font-serif text-lg font-black text-slate-800 tracking-tight leading-tight group-hover:text-[#ff0063] transition duration-200">
              {product.name}
            </h3>
          </div>

          <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
            {product.description}
          </p>

          {/* Selection of options (e.g. fillings, flavors) */}
          {product.options && (
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {product.optionsLabel || 'Opciones'}
              </label>
              <select
                value={selectedOption}
                onChange={(e) => setSelectedOption(e.target.value)}
                className="w-full text-xs rounded-xl bg-slate-50 border border-slate-200 py-1.5 px-2.5 text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#ff0063]"
                id={`option-select-${product.id}`}
              >
                {product.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Sizes and Prices matrices */}
          {hasSizes && (
            <div className="space-y-1.5 pt-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Seleccioná la Medida:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {product.sizes!.map((sz, idx) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSizeIndex(idx)}
                    className="text-xs font-semibold py-1 px-2.5 rounded-xl border transition cursor-pointer"
                    style={{
                      backgroundColor: selectedSizeIndex === idx ? '#ff0063' : '#f8fafc',
                      borderColor: selectedSizeIndex === idx ? '#ff0063' : '#e2e8f0',
                      color: selectedSizeIndex === idx ? '#fff' : '#475569'
                    }}
                    id={`size-btn-${product.id}-${idx}`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 space-y-3">
        {/* Dynamic Pricing display */}
        <div className="flex justify-between items-center">
          <div>
            <span className="text-[10px] font-medium text-slate-400 block font-mono">Precio aproximado</span>
            <div className="flex items-baseline gap-1">
              {product.onDemandOnly ? (
                <span className="text-xs font-bold text-slate-800 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-lg">
                  Bajo Pedido
                </span>
              ) : (
                <>
                  <span className="font-mono text-xl font-black text-rose-600 block">
                    {isNumericPrice ? (
                      `$${(currentPrice * quantity).toLocaleString('es-AR')}`
                    ) : (
                      product.priceText || "$0"
                    )}
                  </span>
                  {quantity > 1 && currentPrice > 0 && (
                    <span className="text-[10px] text-slate-400 font-mono">(${currentPrice.toLocaleString('es-AR')} c/u)</span>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Simple Quantity Multiplier */}
          {!product.onDemandOnly && (
            <div className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200/60 p-1 rounded-xl">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-6 h-6 flex items-center justify-center text-xs font-bold text-slate-600 rounded-lg hover:bg-white transition cursor-pointer"
                disabled={quantity <= 1}
              >
                -
              </button>
              <span className="text-xs font-mono font-bold text-slate-800 w-4 text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-6 h-6 flex items-center justify-center text-xs font-bold text-slate-600 rounded-lg hover:bg-white transition cursor-pointer"
              >
                +
              </button>
            </div>
          )}
        </div>

        {/* Action Button */}
        {product.onDemandOnly ? (
          <a
            href={`https://wa.me/${settings.whatsappNumber}?text=Hola%20Arlene%21%20Me%20interesa%20consultar%20por%20${encodeURIComponent(product.name)}`}
            target="_blank"
            rel="noreferrer"
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#ff0063] hover:bg-[#ff0063]/90 text-white font-bold py-2.5 text-xs transition uppercase tracking-wider cursor-pointer"
          >
            Consultar por WhatsApp
            <ShoppingBag className="w-3.5 h-3.5" />
          </a>
        ) : (
          <button
            onClick={handleAdd}
            disabled={justAdded}
            className={`w-full flex items-center justify-center gap-2 rounded-xl font-bold py-2.5 text-xs transition uppercase tracking-wider cursor-pointer shadow-sm ${
              justAdded
                ? 'bg-green-600 text-white'
                : 'bg-[#ff0063] hover:bg-[#ff0063]/90 text-white hover:shadow-md'
            }`}
            id={`add-btn-${product.id}`}
          >
            {justAdded ? (
              <>
                <Check className="w-4 h-4 text-emerald-100 animate-bounce" />
                ¡Agregado al pedido!
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 text-rose-100" />
                Agregar al Pedido
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
