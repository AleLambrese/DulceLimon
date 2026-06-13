import React, { useState, useEffect } from 'react';
import { CustomCakeOrder } from '../types';
import { Check, Info, Sparkles, Wand2, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CustomCakeBuilderProps {
  onAddCustomCake: (cake: Omit<CustomCakeOrder, 'id'>) => void;
}

const BASE_PRICES: { [key: string]: number } = {
  '16cm (Para ~10 personas)': 36000,
  '20cm (Para ~15 personas)': 48000,
  '25cm (Para ~22 personas)': 60000,
  '26cm (Para ~27 personas)': 67000,
  '28cm (Para ~35 personas)': 75000,
};

const CLASSIC_FILLINGS = [
  'Dulce de Leche Repostero',
  'Crema Chantilly batida',
  'Crema Mocka suave',
  'Ganache de Chocolate Semiamargo',
  'Mousse de Coco rallado',
];

const SPECIAL_FILLINGS = [
  'Crema Oreo (con pedacitos) (+$6000)',
  'Crema Chocotorta (con Chocolinas) (+$6000)',
  'Mousse de Frutilla natural (+$6000)',
];

const PREMIUM_ADDITIONS = [
  'Ninguno',
  'Cerezas al Maraschino (+$4000)',
  'Frutos Rojos seleccionados (+$4000)',
  'Frutillas frescas (+$4000)',
];

const COMPLIMENTARY_ADDITIONS = [
  'Ninguno',
  'Duraznos en Almíbar',
  'Merenguitos Secos',
  'Banana rebanada',
  'Chips de Chocolate Blanco',
  'Chips de Chocolate Negro',
];

export default function CustomCakeBuilder({ onAddCustomCake }: CustomCakeBuilderProps) {
  // Config state
  const [selectedSize, setSelectedSize] = useState(Object.keys(BASE_PRICES)[1]); // default to 20cm
  const [bizcochuelo, setBizcochuelo] = useState('Vainilla');
  const [selectedFillings, setSelectedFillings] = useState<string[]>(['Dulce de Leche Repostero']);
  const [premiumAddition, setPremiumAddition] = useState('Ninguno');
  const [freeAddition, setFreeAddition] = useState('Ninguno');
  const [decoracion, setDecoracion] = useState('Crema Chantilly con detalles perfectos');
  const [observaciones, setObservaciones] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  
  // Real-time calculated price
  const [computedPrice, setComputedPrice] = useState(0);

  useEffect(() => {
    let finalPrice = BASE_PRICES[selectedSize] || 36000;

    // Check special fillings (any chosen filling containing +$6000 add cost)
    selectedFillings.forEach(filling => {
      if (filling.includes('+$6000')) {
        finalPrice += 6000;
      }
    });

    // Check premium additions
    if (premiumAddition !== 'Ninguno') {
      finalPrice += 4000;
    }

    setComputedPrice(finalPrice * quantity);
  }, [selectedSize, selectedFillings, premiumAddition, quantity]);

  const toggleFilling = (fillingName: string) => {
    if (selectedFillings.includes(fillingName)) {
      // Don't allow empty fillings
      if (selectedFillings.length > 1) {
        setSelectedFillings(selectedFillings.filter(f => f !== fillingName));
      }
    } else {
      if (selectedFillings.length < 2) {
        setSelectedFillings([...selectedFillings, fillingName]);
      } else {
        // Swap or let them know max is 2
        setSelectedFillings([selectedFillings[1], fillingName]);
      }
    }
  };

  const handleCreate = () => {
    // Humanized text representation of the additions
    const additionsList: string[] = [];
    if (premiumAddition !== 'Ninguno') additionsList.push(premiumAddition);
    if (freeAddition !== 'Ninguno') additionsList.push(freeAddition);

    // Filtered name files of chosen parameters
    const cleanFillingsList = selectedFillings.map(f => f.replace(' (+$6000)', ''));

    onAddCustomCake({
      size: selectedSize,
      bizcochuelo,
      fillings: cleanFillingsList,
      additions: additionsList,
      decoracion,
      observaciones: observaciones.trim() || undefined,
      price: computedPrice,
      quantity,
    });

    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
    }, 2000);

    // reset fields
    setSelectedFillings(['Dulce de Leche Repostero']);
    setPremiumAddition('Ninguno');
    setFreeAddition('Ninguno');
    setObservaciones('');
    setQuantity(1);
  };

  return (
    <section
      id="custom-cake-builder"
      className="rounded-3xl border-4 border-[#ff0063]/20 bg-white p-6 sm:p-8 shadow-xl max-w-4xl mx-auto"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-rose-50 mb-6">
        <div>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 bg-rose-50 px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            <Wand2 className="w-3.5 h-3.5" /> Generador Interactivo
          </span>
          <h2 className="font-serif text-3xl font-black text-slate-800">
            Armá tu Torta Personalizada de Cumpleaños 🎂
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Bizcochuelo súper esponjoso de vainilla o chocolate, seleccioná tus rellenos preferidos y decoraciones.
          </p>
        </div>
        <div className="hidden sm:block text-right bg-rose-50 border border-rose-100 p-3 rounded-2xl">
          <span className="text-[10px] text-rose-500 font-bold block uppercase tracking-wider">Trato 100% Humano</span>
          <span className="text-xs font-semibold text-slate-700">Aceptamos temática Florky</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Form controls */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* STEP 1: SIZE */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5 uppercase tracking-wide">
              <span className="w-5 h-5 rounded-full bg-[#ff0063] text-white flex items-center justify-center text-xs">1</span>
              Seleccioná el Diámetro / Porciones:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {Object.keys(BASE_PRICES).map((szName) => (
                <button
                  key={szName}
                  type="button"
                  onClick={() => setSelectedSize(szName)}
                  className="flex justify-between items-center text-xs font-medium p-3.5 rounded-2xl border transition cursor-pointer text-left"
                  style={{
                    backgroundColor: selectedSize === szName ? '#ff0063' : '#fff',
                    borderColor: selectedSize === szName ? '#ff0063' : '#e2e8f0',
                    color: selectedSize === szName ? '#fff' : '#475569'
                  }}
                  id={`cake-builder-size-${szName}`}
                >
                  <span>{szName.split(' ')[0]}</span>
                  <div className="flex flex-col items-end">
                    <span className={`text-[10px] uppercase font-bold block ${selectedSize === szName ? 'text-rose-100' : 'text-slate-400'}`}>
                      Base:
                    </span>
                    <span className="font-mono font-bold">${BASE_PRICES[szName].toLocaleString('es-AR')}</span>
                  </div>
                </button>
              ))}
            </div>
            <p className="text-[11px] text-slate-400 flex items-center gap-1">
              <Info className="w-3.5 h-3.5 text-amber-500" />
              Todas nuestras tortas tienen una altura generosa de aproximadamente 9cm a 11cm.
            </p>
          </div>

          {/* STEP 2: SPONGE BASE */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5 uppercase tracking-wide">
              <span className="w-5 h-5 rounded-full bg-[#ff0063] text-white flex items-center justify-center text-xs">2</span>
              Sabor del Bizcochuelo:
            </h3>
            <div className="flex flex-col sm:flex-row gap-2">
              {['Bizcochuelo de Vainilla natural', 'Bizcochuelo de Chocolate intenso'].map((flavor) => {
                const isSelected = bizcochuelo === flavor;
                return (
                  <button
                    key={flavor}
                    type="button"
                    onClick={() => setBizcochuelo(flavor)}
                    className="flex-1 py-3 px-4 text-xs font-semibold rounded-2xl border transition text-center cursor-pointer"
                    style={{
                      backgroundColor: isSelected ? '#ff0063' : '#fff',
                      borderColor: isSelected ? '#ff0063' : '#e2e8f0',
                      color: isSelected ? '#fff' : '#475569'
                    }}
                    id={`cake-builder-bizcochuelo-${flavor.split(' ')[0]}`}
                  >
                    {flavor}
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 3: FILLINGS Selector (Up to 2) */}
          <div className="space-y-2">
            <div className="flex justify-between items-baseline">
              <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5 uppercase tracking-wide">
                <span className="w-5 h-5 rounded-full bg-[#ff0063] text-white flex items-center justify-center text-xs">3</span>
                Elegí tus Rellenos (Seleccioná hasta 2):
              </h3>
              <span className="text-[10px] font-mono text-[#ff0063] bg-rose-50 px-2 py-0.5 rounded-full font-bold">
                Elegidos: {selectedFillings.length}/2
              </span>
            </div>

            {/* Classic list */}
            <div className="space-y-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Rellenos Clásicos (Incluidos):</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {CLASSIC_FILLINGS.map(cf => {
                  const isChecked = selectedFillings.includes(cf);
                  return (
                    <button
                      key={cf}
                      onClick={() => toggleFilling(cf)}
                      className="flex items-center gap-2 text-xs p-2.5 rounded-xl border text-left cursor-pointer transition bg-slate-50 border-slate-200"
                      style={{
                        borderColor: isChecked ? '#ff0063' : '#e2e8f0',
                        backgroundColor: isChecked ? '#fff5f7' : '#f8fafc',
                        color: isChecked ? '#9d174d' : '#475569'
                      }}
                      id={`cake-builder-filling-classic-${cf}`}
                    >
                      <div className={`w-4 h-4 rounded flex items-center justify-center border text-white ${isChecked ? 'bg-[#ff0063] border-[#ff0063]' : 'border-slate-300'}`}>
                        {isChecked && '✓'}
                      </div>
                      <span>{cf}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Special list (+$6000) */}
            <div className="space-y-1 pt-1">
              <span className="text-[10px] text-amber-600 font-bold uppercase tracking-wider block">Rellenos Especiales (+$6.000):</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {SPECIAL_FILLINGS.map(sf => {
                  const isChecked = selectedFillings.includes(sf);
                  return (
                    <button
                      key={sf}
                      onClick={() => toggleFilling(sf)}
                      className="flex items-center gap-2 text-xs p-2.5 rounded-xl border text-left cursor-pointer transition bg-slate-50 border-slate-200"
                      style={{
                        borderColor: isChecked ? '#ff0063' : '#e2e8f0',
                        backgroundColor: isChecked ? '#fff5f7' : '#f8fafc',
                        color: isChecked ? '#9d174d' : '#475569'
                      }}
                      id={`cake-builder-filling-special-${sf}`}
                    >
                      <div className={`w-4 h-4 rounded flex items-center justify-center border text-white ${isChecked ? 'bg-[#ff0063] border-[#ff0063]' : 'border-slate-300'}`}>
                        {isChecked && '✓'}
                      </div>
                      <span className="font-semibold">{sf}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* STEP 4: ADDITIONS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            
            {/* Premium with cost (+$4000) */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase text-slate-500 block">
                Agregado Extra Premium (+$4.000):
              </label>
              <select
                value={premiumAddition}
                onChange={(e) => setPremiumAddition(e.target.value)}
                className="w-full text-xs rounded-xl bg-slate-50 border border-slate-200 py-2.5 px-3 text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#ff0063]"
                id="select-premium-addition"
              >
                {PREMIUM_ADDITIONS.map((add) => (
                  <option key={add} value={add}>
                    {add}
                  </option>
                ))}
              </select>
            </div>

            {/* Free complimentary */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase text-slate-500 block">
                Agregado Extra (Sin costo):
              </label>
              <select
                value={freeAddition}
                onChange={(e) => setFreeAddition(e.target.value)}
                className="w-full text-xs rounded-xl bg-slate-50 border border-slate-200 py-2.5 px-3 text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#ff0063]"
                id="select-free-addition"
              >
                {COMPLIMENTARY_ADDITIONS.map((add) => (
                  <option key={add} value={add}>
                    {add}
                  </option>
                ))}
              </select>
            </div>

          </div>

          {/* STEP 5: DECORATION */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-800 uppercase block">Estilo de Decoración Seleccionada:</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                'Crema Chantilly suave con picos decorados',
                'Pasta Vallina moldeable (personalizable con colores)',
              ].map((style) => (
                <button
                  key={style}
                  type="button"
                  onClick={() => setDecoracion(style)}
                  className="p-3 text-xs font-medium rounded-xl border text-center transition cursor-pointer"
                  style={{
                    backgroundColor: decoracion === style ? '#ff0063' : '#fff',
                    borderColor: decoracion === style ? '#ff0063' : '#e2e8f0',
                    color: decoracion === style ? '#fff' : '#475569'
                  }}
                  id={`cake-builder-deco-${style}`}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Right Summary column */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-2xl bg-rose-50/40 border border-rose-100 p-5 space-y-4">
            <h4 className="font-serif text-lg font-black text-[#ff0063] flex items-center gap-1.5 border-b border-rose-100 pb-2">
              <Sparkles className="w-4 h-4 fill-[#ff0063] text-[#ff0063]" />
              Resumen de tu Torta
            </h4>

            {/* Specs listing */}
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li className="flex justify-between items-baseline">
                <span className="text-slate-400">Diámetro y Base:</span>
                <span className="font-bold text-slate-800 text-right">{selectedSize}</span>
              </li>
              <li className="flex justify-between items-baseline">
                <span className="text-slate-400">Bizcochuelo:</span>
                <span className="font-semibold text-slate-800 text-right">{bizcochuelo}</span>
              </li>
              <li className="space-y-1">
                <span className="text-slate-400 block pb-0.5">Rellenos elegidos:</span>
                <div className="flex flex-wrap gap-1 justify-end">
                  {selectedFillings.map(f => (
                    <span key={f} className="bg-[#ff0063]/10 text-rose-900 border border-rose-100 px-2 py-0.5 rounded-lg font-medium text-[11px]">
                      {f.replace(' (+$6000)', '')}
                    </span>
                  ))}
                </div>
              </li>
              <li className="flex justify-between items-baseline">
                <span className="text-slate-400">Fruta/Topping con costo:</span>
                <span className="font-bold text-slate-800 text-right">{premiumAddition}</span>
              </li>
              <li className="flex justify-between items-baseline">
                <span className="text-slate-400">Adicional sin costo:</span>
                <span className="font-semibold text-slate-800 text-right">{freeAddition}</span>
              </li>
              <li className="flex justify-between items-baseline">
                <span className="text-slate-400">Estilo de Decoración:</span>
                <span className="font-semibold text-slate-800 text-right">{decoracion.split(' ')[0]}</span>
              </li>
            </ul>

            {/* Custom Notes / Florky text drawing template */}
            <div className="space-y-1.5 pt-2 border-t border-rose-100">
              <label className="text-[10px] uppercase font-mono font-bold text-rose-500 block">
                ✍️ Dibujo / Texto de la Torta:
              </label>
              <textarea
                value={observaciones}
                onChange={(e) => setObservaciones(e.target.value)}
                placeholder="Ejemplo: Frase de Florky '¡Feliz día Súper Papá!' con un dibujo divertido, o decoración en tonos celestes..."
                maxLength={250}
                rows={3}
                className="w-full text-xs rounded-xl bg-white border border-rose-200/50 p-2.5 text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-[#ff0063]"
                id="input-cake-notes"
              />
            </div>

            {/* Summary Price / Quantities */}
            <div className="pt-3 border-t border-rose-100 space-y-3">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1">
                  <span className="text-xs font-semibold text-slate-600">Cantidad:</span>
                  <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-slate-200">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-5 h-5 flex items-center justify-center text-xs font-bold text-slate-500 hover:bg-slate-100 rounded cursor-pointer"
                    >
                      -
                    </button>
                    <span className="text-xs font-mono font-bold text-slate-800 w-4 text-center">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-5 h-5 flex items-center justify-center text-xs font-bold text-slate-500 hover:bg-slate-100 rounded cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block font-mono">Subtotal estimado</span>
                  <span className="font-mono text-2xl font-black text-rose-600 block">
                    ${computedPrice.toLocaleString('es-AR')}
                  </span>
                </div>
              </div>

              {/* Confirm / Save widget */}
              <button
                type="button"
                onClick={handleCreate}
                disabled={justAdded}
                className={`w-full flex items-center justify-center gap-2 rounded-xl py-3 px-4 text-xs font-bold transition uppercase tracking-wider cursor-pointer shadow-md ${
                  justAdded
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#ff0063] hover:bg-[#ff0063]/90 text-white hover:shadow-lg hover:shadow-rose-100'
                }`}
                id="btn-add-custom-cake"
              >
                {justAdded ? (
                  <>✓ ¡Agregada al carrito!</>
                ) : (
                  <>Agregar Torta al Carrito 🍰</>
                )}
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
