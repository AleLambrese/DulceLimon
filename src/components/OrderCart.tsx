import React, { useState } from 'react';
import { CartItem, CustomCakeOrder, BusinessSettings } from '../types';
import { Trash2, MessageCircle, HelpCircle, ClipboardCheck, ShoppingBag, Truck, Gift, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface OrderCartProps {
  cartItems: CartItem[];
  customCakes: CustomCakeOrder[];
  onRemoveItem: (id: string) => void;
  onRemoveCustomCake: (id: string) => void;
  onClearCart: () => void;
  onUpdateCartItemQty: (id: string, newQty: number) => void;
  onUpdateCustomCakeQty: (id: string, newQty: number) => void;
  settings: BusinessSettings;
}

export default function OrderCart({
  cartItems,
  customCakes,
  onRemoveItem,
  onRemoveCustomCake,
  onClearCart,
  onUpdateCartItemQty,
  onUpdateCustomCakeQty,
  settings,
}: OrderCartProps) {
  // Checkout Form specs
  const [customerName, setCustomerName] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'pickup' | 'delivery'>('pickup');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [deliveryTime, setDeliveryTime] = useState('');
  const [orderNotes, setOrderNotes] = useState('');

  const [formError, setFormError] = useState('');

  // Computes
  const totalItems = cartItems.reduce((acc, curr) => acc + curr.quantity, 0) +
                     customCakes.reduce((acc, curr) => acc + curr.quantity, 0);

  const totalCost = cartItems.reduce((acc, curr) => acc + curr.price, 0) +
                    customCakes.reduce((acc, curr) => acc + curr.price, 0);

  const hasItems = totalItems > 0;

  // Compile WhatsApp link & message
  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!customerName.trim()) {
      setFormError('Por favor, ingresÃ¡ tu nombre para que Arlene sepa quiÃ©n sos.');
      return;
    }
    if (!deliveryDate) {
      setFormError('Por favor, indicanos una fecha estimada de entrega/retiro.');
      return;
    }
    if (!deliveryTime) {
      setFormError('Por favor, indicanos una hora o rango horario estimado.');
      return;
    }
    if (deliveryMethod === 'delivery' && !deliveryAddress.trim()) {
      setFormError('Por favor, indicanos la direcciÃ³n de entrega en Godoy Cruz o cercanÃ­as.');
      return;
    }

    // Build perfect text block
    let message = `Â¡Hola Arlene! ðŸ‹ Vengo de tu catÃ¡logo inteligente de *Dulce LimÃ³n* y quiero coordinar el siguiente pedido:\n\n`;
    message += `ðŸ‘¤ *Cliente:* ${customerName.trim()}\n`;
    message += `ðŸ“… *Fecha:* ${deliveryDate}\n`;
    message += `ðŸ•’ *Horario estimado:* ${deliveryTime}\n`;
    message += `ðŸ›µ *Modalidad:* ${deliveryMethod === 'delivery' ? 'EnvÃ­o a Domicilio' : 'Retiro por Local'}\n`;
    
    if (deliveryMethod === 'delivery') {
      message += `ðŸ“ *DirecciÃ³n:* ${deliveryAddress.trim()}\n`;
    }

    if (orderNotes.trim()) {
      message += `âœï¸ *Observaciones:* ${orderNotes.trim()}\n`;
    }

    message += `\nðŸ›’ *DETALLE DE MI PEDIDO:*\n`;
    message += `=============================\n`;

    // Normal items representation
    cartItems.forEach((item) => {
      const isFitLabel = item.isFitness ? ' [FITNESS ðŸŒ±]' : '';
      const optionLabel = item.selectedOption ? ` (${item.selectedOption})` : '';
      const sizeLabel = item.size ? ` - ${item.size}` : '';
      message += `â€¢ ${item.quantity}x *${item.name}*${isFitLabel}${sizeLabel}${optionLabel}\n`;
      message += `  Subtotal: $${item.price.toLocaleString('es-AR')}\n\n`;
    });

    // Custom cakes representation
    customCakes.forEach((cake, idx) => {
      message += `ðŸŽ‚ *Torta Personalizada #${idx + 1} (${cake.size.split(' ')[0]})*\n`;
      message += `   - Bizcochuelo: ${cake.bizcochuelo}\n`;
      message += `   - Rellenos: ${cake.fillings.join(' y ')}\n`;
      if (cake.additions.length > 0) {
        message += `   - Extras: ${cake.additions.join(', ')}\n`;
      }
      message += `   - Cobertura: ${cake.decoracion}\n`;
      if (cake.observaciones) {
        message += `   - Dedicatoria/Estilo: "${cake.observaciones}"\n`;
      }
      message += `   Cantidad: ${cake.quantity} | Subtotal: $${cake.price.toLocaleString('es-AR')}\n\n`;
    });

    message += `=============================\n`;
    message += `ðŸ’° *TOTAL ESTIMADO:* $${totalCost.toLocaleString('es-AR')}\n\n`;
    message += `Â¿Me confirmÃ¡s el pedido para coordinar el medio de pago? Â¡MuchÃ­simas gracias! ðŸ˜ŠðŸ°`;

    // WhatsApp API redirect
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${settings.whatsappNumber}?text=${encodedMessage}`;

    // Open WhatsApp directly
    window.open(whatsappUrl, '_blank');

    // Automatically clear the cart items and order info once dispatched
    onClearCart();
    setDeliveryAddress('');
    setDeliveryDate('');
    setDeliveryTime('');
    setOrderNotes('');
    setFormError('');
  };

  return (
    <section
      id="shopping-cart-section"
      className="max-w-4xl mx-auto rounded-3xl bg-white border border-rose-100 p-6 sm:p-8 shadow-lg space-y-6"
    >
      <div className="flex justify-between items-baseline border-b border-slate-100 pb-4">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-black text-slate-800 flex items-center gap-2">
            ðŸ“Œ Mi Carrito de Pedido
            <span className="text-xs bg-[#ff0063] font-mono text-white px-2 py-0.5 rounded-full font-bold">
              {totalItems} items
            </span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Los precios son estimativos en base a las medidas oficiales. El total se confirmarÃ¡ por chat.
          </p>
        </div>
        
        {hasItems && (
          <button
            onClick={onClearCart}
            className="text-xs font-semibold text-slate-400 hover:text-rose-600 transition flex items-center gap-1.5 hover:bg-rose-50/50 px-3 py-1.5 rounded-xl cursor-pointer"
            id="btn-clear-cart"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Vaciar todo
          </button>
        )}
      </div>

      {!hasItems ? (
        <div className="text-center py-12 px-4 rounded-2xl bg-slate-50/40 border border-dashed border-slate-200">
          <div className="w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center mx-auto text-3xl mb-4">
            ðŸ˜‹
          </div>
          <h3 className="font-serif text-lg font-bold text-slate-700">Tu carrito estÃ¡ esperando algo rico</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
            NavegÃ¡ por las variedades de tortas heladas, tartas tradicionales, la lÃ­nea fitness o armÃ¡ tu diseÃ±o de cumpleaÃ±os. Â¡Sumalos con el botÃ³n "Agregar al Pedido"!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Cart Item Column List */}
          <div className="lg:col-span-7 space-y-4">
            
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">ArtÃ­culos Seleccionados:</h3>
            
            <div className="space-y-3">
              {/* Standard selected items */}
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:justify-between sm:items-center bg-slate-50 border border-slate-100 p-3.5 rounded-2xl gap-3 text-xs"
                  id={`cart-item-${item.id}`}
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-bold text-slate-800 truncate">{item.name}</span>
                      {item.isFitness ? (
                        <span className="bg-green-100 text-green-800 text-[9px] font-bold px-1.5 rounded uppercase">Fit</span>
                      ) : (
                        <span className="bg-rose-100 text-rose-800 text-[9px] font-bold px-1.5 rounded uppercase">Trad</span>
                      )}
                    </div>
                    
                    <div className="text-slate-500 font-mono text-[11px] flex flex-wrap gap-2">
                      {item.size && <span>â€¢ Medida: {item.size}</span>}
                      {item.selectedOption && <span>â€¢ OpciÃ³n: {item.selectedOption}</span>}
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto pt-2.5 sm:pt-0 border-t border-dashed border-slate-200 sm:border-t-0 shrink-0">
                    {/* Compact Quantity Editor */}
                    <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-slate-200">
                      <button
                        onClick={() => onUpdateCartItemQty(item.id, Math.max(1, item.quantity - 1))}
                        className="w-4 h-4 flex items-center justify-center text-xs font-bold text-slate-500 hover:bg-slate-100 rounded cursor-pointer"
                      >
                        -
                      </button>
                      <span className="font-mono font-bold w-4 text-center text-slate-800">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateCartItemQty(item.id, item.quantity + 1)}
                        className="w-4 h-4 flex items-center justify-center text-xs font-bold text-slate-500 hover:bg-slate-100 rounded cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="text-right font-mono font-bold text-slate-700 w-16">
                        ${item.price.toLocaleString('es-AR')}
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                      >
                        âœ•
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Custom Cakes list */}
              {customCakes.map((cake) => (
                <div
                  key={cake.id}
                  className="flex flex-col sm:flex-row sm:justify-between sm:items-center bg-rose-50/40 border border-rose-100 p-4 rounded-2xl gap-3 text-xs"
                  id={`cart-custom-cake-${cake.id}`}
                >
                  <div className="space-y-1 min-w-0">
                    <span className="font-serif font-black text-rose-900 block text-sm">
                      ðŸŽ‚ Torta CumpleaÃ±os ({cake.size.split(' ')[0]})
                    </span>
                    
                    <div className="text-slate-600 text-[11px] space-y-0.5 font-sans">
                      <div>â€¢ Masa: {cake.bizcochuelo}</div>
                      <div>â€¢ Rellenos: {cake.fillings.join(' y ')}</div>
                      {cake.additions.length > 0 && (
                        <div>â€¢ Toppings: {cake.additions.join(', ')}</div>
                      )}
                      <div>â€¢ Cobertura: {cake.decoracion}</div>
                      {cake.observaciones && (
                        <div className="italic text-rose-700 font-medium">âœï¸ "{cake.observaciones}"</div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto pt-2.5 sm:pt-0 border-t border-dashed border-rose-200/60 sm:border-t-0 shrink-0">
                    {/* Quantity Edit for Custom Cakes */}
                    <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-slate-200">
                      <button
                        onClick={() => onUpdateCustomCakeQty(cake.id, Math.max(1, cake.quantity - 1))}
                        className="w-4 h-4 flex items-center justify-center text-xs font-bold text-slate-500 hover:bg-slate-100 rounded cursor-pointer"
                      >
                        -
                      </button>
                      <span className="font-mono font-bold w-4 text-center text-slate-800">{cake.quantity}</span>
                      <button
                        onClick={() => onUpdateCustomCakeQty(cake.id, cake.quantity + 1)}
                        className="w-4 h-4 flex items-center justify-center text-xs font-bold text-slate-500 hover:bg-slate-100 rounded cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="text-right font-mono font-bold text-slate-700 w-16">
                        ${cake.price.toLocaleString('es-AR')}
                      </div>

                      <button
                        onClick={() => onRemoveCustomCake(cake.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                      >
                        âœ•
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Sumary and deliver constraints */}
            <div className="bg-yellow-500/10 border border-yellow-200/50 p-4 rounded-2xl flex gap-3 text-xs text-amber-900">
              <Truck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-2">
                <span className="font-bold block">Envíos en Godoy Cruz, Mendoza</span>
                <p>Coordinamos envíos personalizados de manera privada.</p>
                <p>Tomamos pedidos del día hasta la 1:00 am.</p>
                <p>Coordinación total por WhatsApp.</p>
                <p>Si preferís retirar en persona, te brindaremos la dirección exacta una vez que confirmemos los detalles de tu compra.</p>
              </div>
            </div>

          </div>

          {/* Form Checkout metadata column */}
          <form onSubmit={handleCheckout} className="lg:col-span-5 space-y-5 bg-slate-50 p-5 rounded-2xl border border-slate-100">
            <h3 className="font-serif text-lg font-black text-slate-800 pb-2 border-b border-slate-200">
              CoordinaciÃ³n de Entrega
            </h3>

            {formError && (
              <div className="bg-rose-50 text-rose-800 p-3 rounded-xl border border-rose-100 text-xs font-semibold">
                âš ï¸ {formError}
              </div>
            )}

            {/* Name Input */}
            <div className="space-y-1">
              <label htmlFor="customer-name" className="text-xs font-bold text-slate-600 uppercase block">Nombre Completo:</label>
              <input
                id="customer-name"
                name="customer-name"
                type="text"
                placeholder="Ej. Ana BelÃ©n PÃ©rez"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full text-xs rounded-xl bg-white border border-slate-200 py-2.5 px-3 text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#ff0063]"
                required
              />
            </div>

            {/* Delivery choice Toggles */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-600 uppercase block">Â¿CÃ³mo lo querÃ©s recibir?:</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setDeliveryMethod('pickup')}
                  className={`flex-1 py-2 text-xs font-bold rounded-xl border transition cursor-pointer text-center ${
                    deliveryMethod === 'pickup'
                      ? 'bg-[#ff0063] border-[#ff0063] text-white'
                      : 'bg-white border-slate-200 text-slate-600'
                  }`}
                  id="checkout-method-pickup"
                >
                  ðŸ¬ Retiro Local
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryMethod('delivery')}
                  className={`flex-1 py-2 text-xs font-bold rounded-xl border transition cursor-pointer text-center ${
                    deliveryMethod === 'delivery'
                      ? 'bg-[#ff0063] border-[#ff0063] text-white'
                      : 'bg-white border-slate-200 text-slate-600'
                  }`}
                  id="checkout-method-delivery"
                >
                  ðŸ›µ EnvÃ­o Domicilio
                </button>
              </div>
            </div>

            {/* Delivery address (if toggled) */}
            {deliveryMethod === 'delivery' && (
              <div className="space-y-1 relative">
                <label htmlFor="delivery-address" className="text-xs font-bold text-slate-600 uppercase block">DirecciÃ³n en Godoy Cruz:</label>
                <input
                  id="delivery-address"
                  name="delivery-address"
                  type="text"
                  placeholder="Calle, nÃºmero, barrio o indicaciones"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  className="w-full text-xs rounded-xl bg-white border border-slate-200 py-2.5 px-3 text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#ff0063]"
                  required={deliveryMethod === 'delivery'}
                />
              </div>
            )}

            {/* Date Picker & Time */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="delivery-date" className="text-xs font-bold text-slate-600 uppercase block">Â¿QuÃ© dÃ­a?:</label>
                <input
                  id="delivery-date"
                  name="delivery-date"
                  type="date"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  className="w-full text-xs rounded-xl bg-white border border-slate-200 py-2 px-2.5 text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#ff0063]"
                  required
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="delivery-time" className="text-xs font-bold text-slate-600 uppercase block">Â¿QuÃ© hora?:</label>
                <input
                  id="delivery-time"
                  name="delivery-time"
                  type="text"
                  placeholder="Ej: 17:00hs o Tarde"
                  value={deliveryTime}
                  onChange={(e) => setDeliveryTime(e.target.value)}
                  className="w-full text-xs rounded-xl bg-white border border-slate-200 py-2 px-2.5 text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#ff0063]"
                  required
                />
              </div>
            </div>

            {/* Extra Comments */}
            <div className="space-y-1">
              <label htmlFor="checkout-notes" className="text-xs font-bold text-slate-600 uppercase block">Notas Adicionales:</label>
              <textarea
                id="checkout-notes"
                name="checkout-notes"
                value={orderNotes}
                onChange={(e) => setOrderNotes(e.target.value)}
                placeholder="Cualquier aclaraciÃ³n para Arlene (Ej. envolver para regalo, vela, etc.)"
                rows={2}
                className="w-full text-xs rounded-xl bg-white border border-slate-200 p-2.5 text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-[#ff0063]"
              />
            </div>

            {/* Checkout total box */}
            <div className="pt-3 border-t border-slate-200 space-y-4">
              <div className="flex justify-between items-center text-sm font-bold text-slate-700">
                <span>Total Estimado:</span>
                <span className="font-mono text-xl font-black text-[#ff0063]">
                  ${totalCost.toLocaleString('es-AR')}
                </span>
              </div>

              {/* Big compiler launch button */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2.5 rounded-2xl bg-[#ff0063] hover:bg-[#ff0063]/90 text-white font-black py-4 px-4 text-xs tracking-wider uppercase shadow-lg shadow-rose-200 hover:shadow-xl hover:shadow-rose-300 transition duration-300 cursor-pointer"
                id="btn-whatsapp-submit"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                Enviar Pedido por WhatsApp
              </button>

              <div className="text-[10px] text-slate-400 font-mono text-center">
                Al presionar, se armarÃ¡ un mensaje automÃ¡tico con tu selecciÃ³n y abrirÃ¡ WhatsApp para chatear con Arlene Lucero.
              </div>
            </div>

          </form>

        </div>
      )}
    </section>
  );
}

