import React, { useState, useMemo } from 'react';
import { Product, CartItem, Category, BusinessSettings } from '../types';
import ProductCard from './ProductCard';
import { Search, Sparkles, SlidersHorizontal, Leaf, IceCream, Cake, Gift, Candy, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CatalogSectionProps {
  products: Product[];
  categories: Category[];
  onAddToCart: (item: Omit<CartItem, 'id'>) => void;
  isFitnessOnly: boolean;
  onSetFitnessOnly: (fit: boolean) => void;
  settings: BusinessSettings;
}

// Map icons dynamically
const getCategoryIcon = (catId: string) => {
  switch (catId) {
    case 'tortas_heladas':
      return <IceCream className="w-4 h-4" />;
    case 'tartas':
      return <Cake className="w-4 h-4" />;
    case 'alfajores_golosinas':
      return <Candy className="w-4 h-4" />;
    case 'desayunos_personalizados':
      return <Gift className="w-4 h-4" />;
    case 'linea_fitness':
      return <Leaf className="w-4 h-4 text-emerald-600 fill-emerald-100" />;
    default:
      return <Cake className="w-4 h-4" />;
  }
};

export default function CatalogSection({ 
  products, 
  categories, 
  onAddToCart, 
  isFitnessOnly, 
  onSetFitnessOnly,
  settings
}: CatalogSectionProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | 'all'>('all');

  // Multi-criteria filter
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // 1. Fitness filter toggle
      if (isFitnessOnly && !product.isFitness) {
        return false;
      }

      // 2. Category selection filter
      if (activeCategory !== 'all' && product.category !== activeCategory) {
        return false;
      }

      // 3. Search query keyword matching
      if (searchTerm.trim() !== '') {
        const query = searchTerm.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesDesc = product.description.toLowerCase().includes(query);
        const matchesTags = product.options && product.options.some(opt => opt.toLowerCase().includes(query));
        return matchesName || matchesDesc || matchesTags;
      }

      return true;
    });
  }, [products, isFitnessOnly, activeCategory, searchTerm]);

  return (
    <section id="intelligent-catalog" className="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Search Header and Quick Filters Controls */}
      <div className="bg-white rounded-3xl border border-rose-100/50 p-6 shadow-sm space-y-4">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-black text-slate-800 flex items-center gap-2">
              🍰 Catálogo de Pastelería Inteligente
              <Sparkles className="w-5 h-5 text-yellow-500 fill-yellow-400" />
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Fácil de navegar. Elegí, filtrá por tradicional/fitness, sopesá las porciones y armá tu mesa dulce perfecta.
            </p>
          </div>

          {/* Sencilla Búsqueda */}
          <div className="w-full md:w-80 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar (ej. Oreo, Lemon Pie, Alfajor)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-[#ff0063] transition"
              id="catalog-search"
            />
          </div>
        </div>

        {/* Quick horizontal filter tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-50">
          
          <button
            onClick={() => setActiveCategory('all')}
            className="flex items-center gap-1.5 py-2 px-4 rounded-xl text-xs font-semibold cursor-pointer transition"
            style={{
              backgroundColor: activeCategory === 'all' ? '#ff0063' : '#f8fafc',
              borderColor: activeCategory === 'all' ? '#ff0063' : '#e2e8f0',
              borderWidth: '1px',
              color: activeCategory === 'all' ? '#fff' : '#475569'
            }}
            id="filter-cat-all"
          >
            🌟 Ver Todo
          </button>

          {categories.map((catKey) => (
            <button
              key={catKey.id}
              onClick={() => setActiveCategory(catKey.id)}
              className="flex items-center gap-1.5 py-2 px-4 rounded-xl text-xs font-semibold cursor-pointer transition border border-slate-200"
              style={{
                backgroundColor: activeCategory === catKey.id ? '#ff0063' : '#f8fafc',
                borderColor: activeCategory === catKey.id ? '#ff0063' : '#e2e8f0',
                color: activeCategory === catKey.id ? '#fff' : '#475569'
              }}
              id={`filter-cat-${catKey.id}`}
            >
              {getCategoryIcon(catKey.id)}
              {catKey.name}
            </button>
          ))}

        </div>

        {/* Fitness Line Banner Flag */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-[#cee9be]/20 border border-[#cee9be]/80 p-4 rounded-2xl gap-4">
          <div className="flex items-start sm:items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#cee9be] flex items-center justify-center font-bold text-green-800 shrink-0">
              🌱
            </div>
            <div>
              <span className="text-xs font-bold text-green-900 block flex items-center gap-1">
                Línea Fitness Activa
                <span className="text-[9px] bg-green-200 text-green-800 font-bold px-1.5 py-0.2 rounded-full uppercase">Saludable</span>
              </span>
              <span className="text-[11px] text-green-800">
                Postres equilibrados elaborados con stevia natural, avena, algarroba y sin azúcares refinados agregados.
              </span>
            </div>
          </div>

          <button
            onClick={() => onSetFitnessOnly(!isFitnessOnly)}
            className="w-full sm:w-auto text-xs font-bold py-2 px-4 rounded-xl shadow-sm border transition cursor-pointer text-center whitespace-nowrap"
            style={{
              backgroundColor: isFitnessOnly ? '#22c55e' : '#fff',
              borderColor: isFitnessOnly ? '#22c55e' : '#cee9be',
              color: isFitnessOnly ? '#fff' : '#1e3a1e'
            }}
            id="btn-cat-toggle-fitness"
          >
            {isFitnessOnly ? '✓ Solo Fitness Activo' : 'Filtrar Solo Fitness'}
          </button>
        </div>

      </div>

      {/* Grid of Results */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-3xl border border-rose-50 shadow-sm">
          <span className="text-3xl">🧐</span>
          <h3 className="font-serif text-lg font-bold text-slate-700 mt-2">No encontramos coincidencias</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
            Probá buscando términos más generales como "Oreo", "Tarta" o cambiá el filtro rápido si tenés la Línea Fitness seleccionada.
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setActiveCategory('all');
              onSetFitnessOnly(false);
            }}
            className="mt-4 text-xs font-bold bg-[#ff0063] text-white py-2 px-4 rounded-xl cursor-pointer shadow"
            id="reset-filters"
          >
            Restaurar filtros
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} settings={settings} />
          ))}
        </div>
      )}

    </section>
  );
}
