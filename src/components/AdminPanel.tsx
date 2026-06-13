import React, { useState, useEffect } from 'react';
import { Category, Product } from '../types';
import { API_BASE } from '../config';
import { 
  Lock, Loader2, Plus, Edit, Trash2, X, Check, 
  Settings, Image, PlusCircle, ShieldAlert, Sliders, ListFilter
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  categories: Category[];
  products: Product[];
  onRefreshData: () => Promise<void>;
}

export default function AdminPanel({
  isOpen,
  onClose,
  categories,
  products,
  onRefreshData
}: AdminPanelProps) {
  const [pin, setPin] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [activeTab, setActiveTab] = useState<'products' | 'categories' | 'texts'>('products');

  // Async indicators for edits
  const [isSaving, setIsSaving] = useState(false);
  const [asyncError, setAsyncError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Local active entity being edited
  const [editingCategory, setEditingCategory] = useState<Partial<Category> | null>(null);
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  
  // Dynamic Landing Texts editor state
  const [localTexts, setLocalTexts] = useState<any>(null);
  const [isLPLoading, setIsLPLoading] = useState(false);
  const [textsSection, setTextsSection] = useState<'hero' | 'backstory' | 'footer'>('hero');

  // Custom confirmation modal state
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; name: string; type: 'product' | 'category' } | null>(null);

  // Helper lists for dynamic forms
  const [tempSizes, setTempSizes] = useState<string[]>([]);
  const [tempPrices, setTempPrices] = useState<number[]>([]);
  const [newSize, setNewSize] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [tempOptions, setTempOptions] = useState<string[]>([]);
  const [newOption, setNewOption] = useState('');

  // Persist authentication state
  useEffect(() => {
    const savedPin = localStorage.getItem('dulcelimon_admin_pin');
    if (savedPin === '1234') {
      setIsAuthenticated(true);
    }
  }, []);

  // Fetch landing page texts if the admin is authenticated and goes to the 'texts' tab
  useEffect(() => {
    if (isOpen && isAuthenticated && activeTab === 'texts') {
      loadLandingTexts();
    }
  }, [isOpen, isAuthenticated, activeTab]);

  const loadLandingTexts = async () => {
    setIsLPLoading(true);
    setAsyncError('');
    try {
      const res = await fetch(`${API_BASE}/api/landing-texts`);
      if (res.ok) {
        const data = await res.json();
        setLocalTexts(data);
      } else {
        setAsyncError('No se pudieron descargar los textos de la landing.');
      }
    } catch (err) {
      setAsyncError('Error de red al cargar textos de la landing.');
    } finally {
      setIsLPLoading(false);
    }
  };

  const handleSaveLandingTexts = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!localTexts) return;

    setIsSaving(true);
    setAsyncError('');
    setSuccessMsg('');

    try {
      const res = await fetch(`${API_BASE}/api/landing-texts`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-pin': getAdminPinHeader()
        },
        body: JSON.stringify(localTexts)
      });
      const data = await res.json();

      if (res.ok) {
        setSuccessMsg('¡Textos de la Landing guardados y actualizados con éxito en tiempo real!');
        await onRefreshData(); // Propagates changes instantly!
      } else {
        setAsyncError(data.error || 'No se pudieron guardar los textos.');
      }
    } catch (err) {
      setAsyncError('Error de red al guardar textos de la landing.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleVerifyPin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsVerifying(true);
    setAuthError('');

    try {
      const res = await fetch(`${API_BASE}/api/auth/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin }),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setIsAuthenticated(true);
        localStorage.setItem('dulcelimon_admin_pin', pin);
      } else {
        setAuthError(data.error || 'PIN incorrecto. Reintentá.');
      }
    } catch (err) {
      setAuthError('Error de red al verificar. Asegurate que el servidor corra.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('dulcelimon_admin_pin');
    setIsAuthenticated(false);
    setPin('');
  };

  const getAdminPinHeader = () => {
    return localStorage.getItem('dulcelimon_admin_pin') || '';
  };

  // --- CATEGORIES OPERATIONS ---

  const handleInitAddCategory = () => {
    setEditingCategory({ id: '', name: '', description: '' });
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCategory || !editingCategory.name) return;

    setIsSaving(true);
    setAsyncError('');
    setSuccessMsg('');

    const isExisting = !!editingCategory.id;
    const url = isExisting ? `${API_BASE}/api/categories/${editingCategory.id}` : `${API_BASE}/api/categories`;
    const method = isExisting ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'x-admin-pin': getAdminPinHeader()
        },
        body: JSON.stringify(editingCategory)
      });
      const data = await res.json();

      if (res.ok) {
        setSuccessMsg(isExisting ? 'Categoría actualizada con éxito' : 'Categoría creada con éxito');
        await onRefreshData();
        setEditingCategory(null);
      } else {
        setAsyncError(data.error || 'Hubo un error al guardar la categoría');
      }
    } catch (err) {
      setAsyncError('Error de red. No se pudo registrar la categoría.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteCategory = (id: string, name: string) => {
    setDeleteTarget({ id, name, type: 'category' });
  };

  const executeDeleteCategory = async (id: string) => {
    setIsSaving(true);
    setAsyncError('');
    setSuccessMsg('');

    try {
      const res = await fetch(`${API_BASE}/api/categories/${id}`, {
        method: 'DELETE',
        headers: {
          'x-admin-pin': getAdminPinHeader()
        }
      });
      if (res.ok) {
        setSuccessMsg('Categoría eliminada con éxito');
        await onRefreshData();
      } else {
        const data = await res.json();
        setAsyncError(data.error || 'No se pudo eliminar la categoría');
      }
    } catch (err) {
      setAsyncError('Error al contactar con el backend');
    } finally {
      setIsSaving(false);
    }
  };

  // --- PRODUCTS OPERATIONS ---

  const handleInitAddProduct = () => {
    setEditingProduct({
      id: '',
      name: '',
      description: '',
      category: categories[0]?.id || 'tortas_heladas',
      isFitness: false,
      onDemandOnly: false,
      image: '',
      priceText: '',
      minimumQuantity: undefined
    });
    setTempSizes([]);
    setTempPrices([]);
    setTempOptions([]);
  };

  const handleInitEditProduct = (prod: Product) => {
    setEditingProduct({ ...prod });
    setTempSizes(prod.sizes || []);
    setTempPrices(prod.prices || []);
    setTempOptions(prod.options || []);
  };

  // Manage custom Sizes and Prices grid in Form
  const handleAddSizePrice = () => {
    if (!newSize || !newPrice || isNaN(Number(newPrice))) return;
    setTempSizes([...tempSizes, newSize]);
    setTempPrices([...tempPrices, Number(newPrice)]);
    setNewSize('');
    setNewPrice('');
  };

  const handleRemoveSizePrice = (idx: number) => {
    setTempSizes(tempSizes.filter((_, i) => i !== idx));
    setTempPrices(tempPrices.filter((_, i) => i !== idx));
  };

  const handleAddOption = () => {
    if (!newOption.trim()) return;
    setTempOptions([...tempOptions, newOption.trim()]);
    setNewOption('');
  };

  const handleRemoveOption = (idx: number) => {
    setTempOptions(tempOptions.filter((_, i) => i !== idx));
  };

  // Base64 file uploader
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      if (editingProduct) {
        setEditingProduct({
          ...editingProduct,
          image: base64String
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct || !editingProduct.name || !editingProduct.category) return;

    setIsSaving(true);
    setAsyncError('');
    setSuccessMsg('');

    const payload = {
      ...editingProduct,
      sizes: tempSizes,
      prices: tempPrices,
      options: tempOptions,
    };

    const isExisting = !!editingProduct.id;
    const url = isExisting ? `${API_BASE}/api/products/${editingProduct.id}` : `${API_BASE}/api/products`;
    const method = isExisting ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'x-admin-pin': getAdminPinHeader()
        },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (res.ok) {
        setSuccessMsg(isExisting ? 'Producto modificado exitosamente' : 'Producto creado exitosamente');
        await onRefreshData();
        setEditingProduct(null);
      } else {
        setAsyncError(data.error || 'Error al guardar el producto');
      }
    } catch (err) {
      setAsyncError('Error de red al actualizar producto.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteProduct = (id: string, name: string) => {
    setDeleteTarget({ id, name, type: 'product' });
  };

  const executeDeleteProduct = async (id: string) => {
    setIsSaving(true);
    setAsyncError('');
    setSuccessMsg('');

    try {
      const res = await fetch(`${API_BASE}/api/products/${id}`, {
        method: 'DELETE',
        headers: {
          'x-admin-pin': getAdminPinHeader()
        }
      });
      if (res.ok) {
        setSuccessMsg('Producto eliminado con éxito');
        await onRefreshData();
      } else {
        const data = await res.json();
        setAsyncError(data.error || 'No se pudo eliminar el producto');
      }
    } catch (err) {
      setAsyncError('Error de conexión con el backend');
    } finally {
      setIsSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm p-4 sm:p-6 md:p-8 flex items-center justify-center animate-fade-in">
      <div className="relative w-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-2xl border-2 border-rose-100 flex flex-col max-h-[90vh]">
        
        {/* Header decoration */}
        <div className="bg-slate-950 px-6 py-5 flex justify-between items-center text-white shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#dfff3d] flex items-center justify-center text-slate-950 font-bold">
              🔑
            </div>
            <div>
              <h2 className="font-serif text-lg sm:text-xl font-bold tracking-tight">Cruce de Control Administrativo</h2>
              <p className="text-[10px] sm:text-xs text-slate-400 font-mono">Dulce Limón · Integración Full-stack Backend</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-full w-8 h-8 bg-slate-900 hover:bg-rose-600 text-slate-400 hover:text-white flex items-center justify-center font-bold transition cursor-pointer"
            title="Cerrar panel administrativo"
          >
            ✕
          </button>
        </div>

        {/* NOT AUTHENTICATED STATE */}
        {!isAuthenticated ? (
          <div className="flex-grow p-6 sm:p-10 flex flex-col items-center justify-center max-w-md mx-auto text-center space-y-5">
            <div className="w-16 h-16 rounded-3xl bg-rose-50 flex items-center justify-center text-[#ff0063] shadow-md">
              <Lock className="w-8 h-8" />
            </div>
            
            <div className="space-y-1.5">
              <h3 className="font-serif text-xl sm:text-2xl font-black text-slate-800">Acceso Restringido</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-sans">
                Para Arlene Lucero o el personal de Dulce Limón. Por favor ingresá el PIN de seguridad asignado para gestionar categorías y la carta de tortas.
              </p>
            </div>

            <form onSubmit={handleVerifyPin} className="w-full space-y-4">
              <input
                type="password"
                placeholder="Ingresá PIN (ej. 1234)"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                maxLength={8}
                className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-center font-mono text-lg tracking-[0.5em] focus:outline-none focus:ring-2 focus:ring-[#ff0063]/50 focus:border-[#ff0063] transition"
                required
                autoFocus
              />

              {authError && (
                <div className="rounded-xl bg-red-50 text-red-700 text-xs py-2 px-3 flex items-center gap-1.5 font-sans justify-center border border-red-200">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isVerifying}
                className="w-full bg-[#ff0063] hover:bg-[#ff0063]/90 text-white font-bold py-3 px-6 rounded-2xl cursor-pointer text-xs uppercase tracking-wide flex items-center justify-center gap-1 hover:shadow-lg transition disabled:bg-slate-300"
              >
                {isVerifying ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Validando PIN...
                  </>
                ) : (
                  'Desbloquear Dashboard'
                )}
              </button>
            </form>
          </div>
        ) : (
          /* AUTHENTICATED REGION */
          <>
            {/* Top Toolbar Tabs */}
            <div className="bg-slate-50 border-b border-slate-200 px-6 py-3 flex flex-wrap justify-between items-center gap-3 shrink-0">
              <div className="flex gap-2">
                <button
                  onClick={() => { setActiveTab('products'); setEditingProduct(null); setEditingCategory(null); }}
                  className={`py-2 px-4 rounded-xl text-xs font-semibold cursor-pointer transition ${activeTab === 'products' ? 'bg-[#ff0063] text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'}`}
                >
                  🎂 Productos ({products.length})
                </button>
                <button
                  onClick={() => { setActiveTab('categories'); setEditingProduct(null); setEditingCategory(null); }}
                  className={`py-2 px-4 rounded-xl text-xs font-semibold cursor-pointer transition ${activeTab === 'categories' ? 'bg-[#ff0063] text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'}`}
                >
                  📂 Categorías ({categories.length})
                </button>
                <button
                  onClick={() => { setActiveTab('texts'); setEditingProduct(null); setEditingCategory(null); }}
                  className={`py-2 px-4 rounded-xl text-xs font-semibold cursor-pointer transition ${activeTab === 'texts' ? 'bg-[#ff0063] text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'}`}
                >
                  📝 Textos Landing
                </button>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-slate-500 bg-slate-200/50 px-2.5 py-1 rounded-md">
                  Sesión: Arlene 🍋
                </span>
                <button
                  onClick={handleLogout}
                  className="text-xs text-rose-500 font-bold hover:underline"
                >
                  Logout
                </button>
              </div>
            </div>

            {/* Content Area split view */}
            <div className="flex-grow flex flex-col md:flex-row overflow-hidden">
              
              {/* LEFT COLUMN: Entity lists (Listings) */}
              <div className="w-full md:w-5/12 border-b md:border-b-0 md:border-r border-slate-200 overflow-y-auto p-4 space-y-4">
                
                {activeTab === 'products' ? (
                  // PRODUCTS LIST IN LISTING COLUMN
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Carta de Productos</h4>
                      <button
                        onClick={handleInitAddProduct}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold p-1 border-0 rounded-lg cursor-pointer flex items-center justify-center"
                        title="Agregar producto"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="space-y-2">
                      {products.map((prod) => {
                        const cat = categories.find(c => c.id === prod.category);
                        return (
                          <div 
                            key={prod.id}
                            onClick={() => handleInitEditProduct(prod)}
                            className={`p-3 rounded-2xl border transition duration-200 cursor-pointer flex gap-3 items-center ${editingProduct?.id === prod.id ? 'bg-rose-50/70 border-rose-300' : 'bg-white border-slate-100 hover:border-rose-100 hover:bg-slate-50'}`}
                          >
                            <img 
                              src={prod.image || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=300'} 
                              alt={prod.name}
                              referrerPolicy="no-referrer"
                              className="w-11 h-11 rounded-xl object-cover bg-slate-100" 
                            />
                            <div className="min-w-0 flex-grow">
                              <div className="flex items-center gap-1.5">
                                <h5 className="text-xs font-bold text-slate-800 leading-tight truncate">{prod.name}</h5>
                                {prod.isFitness && (
                                  <span className="text-[8px] font-bold bg-green-100 uppercase text-green-700 rounded-full px-1 py-0.2 shrink-0">fit</span>
                                )}
                              </div>
                              <p className="text-[10px] text-slate-400 font-medium truncate mt-0.5">{cat?.name || 'Otro'}</p>
                              <p className="text-[10px] font-mono font-semibold text-[#ff0063] mt-0.5">
                                {prod.onDemandOnly ? 'A Cotizar' : (prod.prices && prod.prices[0] ? `$${prod.prices[0]}` : prod.priceText)}
                              </p>
                            </div>

                            {/* Actions block inside listing element */}
                            <div className="flex gap-1 shrink-0">
                              <button
                                onClick={(e) => { e.stopPropagation(); handleInitEditProduct(prod); }}
                                className="p-1 text-slate-400 hover:text-slate-800 rounded-lg hover:bg-slate-200"
                              >
                                <Edit className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={(e) => { e.stopPropagation(); handleDeleteProduct(prod.id, prod.name); }}
                                className="p-1 text-slate-300 hover:text-red-600 rounded-lg hover:bg-slate-200"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : activeTab === 'categories' ? (
                  // CATEGORIES LIST IN LISTING COLUMN
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Estructura de Categorías</h4>
                      <button
                        onClick={handleInitAddCategory}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold p-1 border-0 rounded-lg cursor-pointer flex items-center justify-center"
                        title="Agregar categoría"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="space-y-2">
                      {categories.map((cat) => (
                        <div 
                          key={cat.id}
                          onClick={() => setEditingCategory({ ...cat })}
                          className={`p-3 rounded-2xl border transition duration-200 cursor-pointer flex justify-between items-center ${editingCategory?.id === cat.id ? 'bg-rose-50/70 border-rose-300' : 'bg-white border-slate-100 hover:border-rose-100 hover:bg-slate-50'}`}
                        >
                          <div className="min-w-0 pr-2">
                            <h5 className="text-xs font-bold text-slate-800 truncate">{cat.name}</h5>
                            <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">{cat.description || 'Sin descripción'}</p>
                            <p className="text-[10px] font-mono text-slate-500 mt-1 uppercase">ID: {cat.id}</p>
                          </div>
                          
                          <div className="flex gap-1 shrink-0">
                            <button
                              onClick={(e) => { e.stopPropagation(); setEditingCategory({ ...cat }); }}
                              className="p-1 text-slate-400 hover:text-slate-800 rounded-lg"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={(e) => { e.stopPropagation(); handleDeleteCategory(cat.id, cat.name); }}
                              className="p-1 text-slate-300 hover:text-red-700 rounded-lg"
                              disabled={['tortas_heladas', 'tartas', 'alfajores_golosinas', 'desayunos_personalizados', 'linea_fitness'].includes(cat.id)}
                              title={['tortas_heladas', 'tartas', 'alfajores_golosinas', 'desayunos_personalizados', 'linea_fitness'].includes(cat.id) ? 'Categoría protegida base' : 'Eliminar categoría'}
                            >
                              <Trash2 className="w-3.5 h-3.5 disabled:opacity-30" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  // LANDING TEXTS SECTION MENU
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Secciones de la Landing</h4>
                    <div className="space-y-2">
                      <div 
                        onClick={() => setTextsSection('hero')}
                        className={`p-3.5 rounded-2xl border transition duration-200 cursor-pointer flex items-center justify-between ${textsSection === 'hero' ? 'bg-rose-50 border-rose-300' : 'bg-white border-slate-100 hover:border-rose-100 hover:bg-slate-50'}`}
                      >
                        <div className="min-w-0">
                          <h5 className="text-xs font-bold text-slate-800">1. Hero Principal & Bienvenida</h5>
                          <p className="text-[10px] text-slate-400 mt-0.5 whitespace-nowrap truncate text-ellipsis">Encabezado, taglines, título, cita de bienvenida</p>
                        </div>
                      </div>

                      <div 
                        onClick={() => setTextsSection('backstory')}
                        className={`p-3.5 rounded-2xl border transition duration-200 cursor-pointer flex items-center justify-between ${textsSection === 'backstory' ? 'bg-rose-50 border-rose-300' : 'bg-white border-slate-100 hover:border-rose-100 hover:bg-slate-50'}`}
                      >
                        <div className="min-w-0">
                          <h5 className="text-xs font-bold text-slate-800">2. Historia de Arlene (Backstory)</h5>
                          <p className="text-[10px] text-slate-400 mt-0.5 whitespace-nowrap truncate text-ellipsis">Párrafos del modal, título de la biografía</p>
                        </div>
                      </div>

                      <div 
                        onClick={() => setTextsSection('footer')}
                        className={`p-3.5 rounded-2xl border transition duration-200 cursor-pointer flex items-center justify-between ${textsSection === 'footer' ? 'bg-rose-50 border-rose-300' : 'bg-white border-slate-100 hover:border-rose-100 hover:bg-slate-50'}`}
                      >
                        <div className="min-w-0">
                          <h5 className="text-xs font-bold text-slate-800">3. Footer, Valores & Contacto</h5>
                          <p className="text-[10px] text-slate-400 mt-0.5 whitespace-nowrap truncate text-ellipsis">Dirección, horarios, lista de valores, sueños</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* RIGHT COLUMN: Active Editing Form or instructions */}
              <div className="w-full md:w-7/12 p-4 sm:p-6 overflow-y-auto bg-slate-50 flex flex-col justify-between">
                
                <div className="space-y-4">
                  {/* Async state response banners */}
                  {successMsg && (
                    <div className="rounded-2xl bg-emerald-50 text-emerald-800 font-sans border border-emerald-200 px-4 py-3 text-xs flex items-center gap-1.5 shadow-sm">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{successMsg}</span>
                    </div>
                  )}

                  {asyncError && (
                    <div className="rounded-2xl bg-red-50 text-red-800 font-sans border border-red-200 px-4 py-3 text-xs flex items-center gap-1.5 shadow-sm">
                      <ShieldAlert className="w-4 h-4 text-red-600 shrink-0" />
                      <span>{asyncError}</span>
                    </div>
                  )}

                  {/* FORM RENDERING CONTROL */}
                  {editingProduct ? (
                    // PRODUCT EDIT FORM
                    <form onSubmit={handleSaveProduct} className="space-y-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                      <div className="flex justify-between items-center border-b border-rose-50 pb-3">
                        <h4 className="font-serif text-sm font-bold text-slate-800 uppercase tracking-wide">
                          {editingProduct.id ? `Editar: ${editingProduct.name}` : 'Nuevo Postre Dulce 🍰'}
                        </h4>
                        <button
                          type="button"
                          onClick={() => setEditingProduct(null)}
                          className="text-xs text-slate-400 hover:text-slate-600 font-bold"
                        >
                          Cancelar
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 uppercase">Nombre del Postre</label>
                          <input
                            type="text"
                            className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-1 focus:ring-[#ff0063]"
                            value={editingProduct.name || ''}
                            onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                            required
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 uppercase">Categoría de la Carta</label>
                          <select
                            className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-1 focus:ring-[#ff0063]"
                            value={editingProduct.category || ''}
                            onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                            required
                          >
                            {categories.map((c) => (
                              <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Descripción / Ingredientes / Sabor</label>
                        <textarea
                          rows={3}
                          className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-1 focus:ring-[#ff0063]"
                          value={editingProduct.description || ''}
                          onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                          placeholder="Fina masa quebrada, doble relleno..."
                        />
                      </div>

                      {/* Swich flags */}
                      <div className="flex flex-wrap gap-4 pt-1.5">
                        <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-stone-700">
                          <input
                            type="checkbox"
                            checked={!!editingProduct.isFitness}
                            onChange={(e) => setEditingProduct({ ...editingProduct, isFitness: e.target.checked })}
                            className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-slate-300"
                          />
                          <span>🌱 Pertenece a la Línea Fitness</span>
                        </label>

                        <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-stone-700">
                          <input
                            type="checkbox"
                            checked={!!editingProduct.onDemandOnly}
                            onChange={(e) => setEditingProduct({ ...editingProduct, onDemandOnly: e.target.checked })}
                            className="w-4 h-4 rounded text-[#ff0063] focus:ring-rose-500 border-slate-300"
                          />
                          <span>Customizado (Se cotiza personalizado)</span>
                        </label>
                      </div>

                      {/* Sizes and Prices dynamic lists */}
                      {!editingProduct.onDemandOnly && (
                        <div className="bg-slate-50 p-3 rounded-xl space-y-3 border border-slate-200/50">
                          <span className="text-[10px] font-bold text-slate-500 uppercase block">Grilla de Tamaños y Precios correspondientes</span>
                          
                          {/* List of size-price pairs added */}
                          {tempSizes.length > 0 && (
                            <div className="space-y-2 pb-2 max-h-48 overflow-y-auto pr-1">
                              {tempSizes.map((sz, idx) => (
                                <div key={idx} className="flex gap-2 items-center bg-white p-2 rounded-xl border border-slate-200 shadow-sm animate-fade-in">
                                  <input
                                    type="text"
                                    value={sz}
                                    onChange={(e) => {
                                      const updated = [...tempSizes];
                                      updated[idx] = e.target.value;
                                      setTempSizes(updated);
                                    }}
                                    className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-100 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#ff0063]"
                                    placeholder="Medida"
                                  />
                                  <span className="text-slate-400 text-xs font-semibold">$</span>
                                  <input
                                    type="number"
                                    value={tempPrices[idx] !== undefined ? tempPrices[idx] : ''}
                                    onChange={(e) => {
                                      const updated = [...tempPrices];
                                      updated[idx] = e.target.value === '' ? 0 : Number(e.target.value);
                                      setTempPrices(updated);
                                    }}
                                    className="w-24 px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-100 text-xs font-mono font-semibold text-rose-600 focus:outline-none focus:ring-1 focus:ring-[#ff0063]"
                                    placeholder="Precio"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveSizePrice(idx)}
                                    className="hover:bg-rose-50 text-slate-300 hover:text-red-600 rounded-lg p-1.5 flex items-center justify-center transition shrink-0 cursor-pointer"
                                    title="Quitar medida"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}

                          <div className="flex gap-2">
                            <input
                              type="text"
                              placeholder="Ej: 16cm o Docena"
                              value={newSize}
                              onChange={(e) => setNewSize(e.target.value)}
                              className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs focus:outline-none"
                            />
                            <input
                              type="number"
                              placeholder="Ej: 30000"
                              value={newPrice}
                              onChange={(e) => setNewPrice(e.target.value)}
                              className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={handleAddSizePrice}
                              className="bg-slate-900 text-white font-bold px-3 py-1.5 rounded-lg text-xs hover:bg-slate-800"
                            >
                              Agregar
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Fallback Custom Price text */}
                      {(editingProduct.onDemandOnly || tempSizes.length === 0) && (
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 uppercase">Texto Informativo de Precio</label>
                          <input
                            type="text"
                            placeholder="Ej: Desde $35000 o $1200 la unidad"
                            className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none"
                            value={editingProduct.priceText || ''}
                            onChange={(e) => setEditingProduct({ ...editingProduct, priceText: e.target.value })}
                          />
                        </div>
                      )}

                      {/* Custom Options selection */}
                      <div className="bg-slate-50 p-3 rounded-xl space-y-2 border border-slate-200/50">
                        <div className="flex justify-between items-center">
                          <label className="text-[10px] font-bold text-slate-500 uppercase">Opciones personalizadas (Sabores, Rellenos)</label>
                          <input
                            type="text"
                            placeholder="Título opción (ej: Relleno)"
                            value={editingProduct.optionsLabel || ''}
                            onChange={(e) => setEditingProduct({ ...editingProduct, optionsLabel: e.target.value })}
                            className="px-2 py-0.8 bg-white border border-slate-300 rounded-md text-[10px] placeholder:text-slate-400 focus:outline-none"
                          />
                        </div>

                        {tempOptions.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pb-1">
                            {tempOptions.map((opt, idx) => (
                              <span key={idx} className="bg-white px-2 py-0.5 rounded-md border text-[10px] text-slate-600 block flex items-center gap-1 font-sans">
                                {opt}
                                <button type="button" onClick={() => handleRemoveOption(idx)} className="text-red-500 font-bold">×</button>
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Ej: Dulce de leche premium"
                            value={newOption}
                            onChange={(e) => setNewOption(e.target.value)}
                            className="flex-grow px-2 py-1 bg-white border rounded-lg text-xs"
                          />
                          <button
                            type="button"
                            onClick={handleAddOption}
                            className="bg-slate-200 hover:bg-slate-300 text-slate-800 px-3 py-1 rounded-lg text-xs"
                          >
                            + Opción
                          </button>
                        </div>
                      </div>

                      {/* Image Field URL with File base64 Upload */}
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-500 uppercase block">Imagen del Producto</label>
                        <div className="flex gap-4 items-center">
                          {editingProduct.image && (
                            <img 
                              src={editingProduct.image} 
                              alt="Vista previa" 
                              referrerPolicy="no-referrer"
                              className="w-16 h-16 rounded-2xl object-cover border border-slate-200 shrink-0 bg-slate-100" 
                            />
                          )}
                          <div className="flex-grow space-y-1.5">
                            <input
                              type="text"
                              placeholder="URL de foto o usar selector abajo"
                              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none"
                              value={editingProduct.image || ''}
                              onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })}
                            />
                            
                            <div className="flex items-center gap-2">
                              <label className="cursor-pointer bg-slate-900 text-white font-bold py-1.5 px-3 rounded-lg text-xs hover:bg-slate-800 transition flex items-center gap-1">
                                <Image className="w-3.5 h-3.5" />
                                Subir Foto Local
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={handleFileChange}
                                />
                              </label>
                              <span className="text-[9px] text-slate-400">Convertirá el archivo a Base64 almacenable</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="pt-2">
                        <button
                          type="submit"
                          disabled={isSaving}
                          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-xs uppercase tracking-wider shadow-sm flex items-center justify-center gap-1.5 disabled:bg-slate-300"
                        >
                          {isSaving ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              Guardando Producto...
                            </>
                          ) : (
                            'Guardar en la Base de Datos'
                          )}
                        </button>
                      </div>
                    </form>
                  ) : activeTab === 'texts' ? (
                    // LANDING TEXTS GENERAL FORM
                    localTexts ? (
                      <form onSubmit={handleSaveLandingTexts} className="space-y-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm animate-fade-in">
                        <div className="flex justify-between items-center border-b border-rose-50 pb-3">
                          <div>
                            <h4 className="font-serif text-sm font-bold text-slate-800 uppercase tracking-wide">
                              Editar: {textsSection === 'hero' ? 'Hero & Bienvenida' : textsSection === 'backstory' ? 'Nuestra Historia' : 'Pie de Página (Footer)'}
                            </h4>
                            <p className="text-[10px] text-slate-400 mt-0.5">Todos los textos se guardan en el archivo de base de datos JSON de inmediato.</p>
                          </div>
                          <span className="text-[10px] font-bold text-[#ff0063] bg-pink-50 px-2.5 py-1 rounded-full uppercase">Sección Activa</span>
                        </div>

                        {textsSection === 'hero' && (
                          <div className="space-y-3.5">
                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-slate-500 uppercase">Línea Superior (Tagline)</label>
                              <input
                                type="text"
                                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-1 focus:ring-[#ff0063]"
                                value={localTexts.tagline || ''}
                                onChange={(e) => setLocalTexts({ ...localTexts, tagline: e.target.value })}
                                required
                              />
                            </div>

                            <div className="border border-slate-200/55 rounded-2xl p-3.5 bg-slate-50/50 space-y-3.5">
                              <span className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">Título Decorativo Segmentado</span>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div className="space-y-1">
                                  <label className="text-[9px] font-bold text-slate-400">Parte 1 (Fijo)</label>
                                  <input
                                    type="text"
                                    className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs"
                                    value={localTexts.titlePart1 || ''}
                                    onChange={(e) => setLocalTexts({ ...localTexts, titlePart1: e.target.value })}
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[9px] font-bold text-rose-500 font-semibold">Subrayado Rosa ("Artesanal")</label>
                                  <input
                                    type="text"
                                    className="w-full px-3 py-2 bg-white rounded-xl border border-rose-300 text-xs text-[#ff0063] font-bold"
                                    value={localTexts.titleArtesanal || ''}
                                    onChange={(e) => setLocalTexts({ ...localTexts, titleArtesanal: e.target.value })}
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[9px] font-bold text-slate-400">Parte 2 (Conector)</label>
                                  <input
                                    type="text"
                                    className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs"
                                    value={localTexts.titlePart2 || ''}
                                    onChange={(e) => setLocalTexts({ ...localTexts, titlePart2: e.target.value })}
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[9px] font-bold text-emerald-600 font-semibold">Subrayado Verde ("Saludable")</label>
                                  <input
                                    type="text"
                                    className="w-full px-3 py-2 bg-white rounded-xl border border-emerald-300 text-xs text-emerald-800 font-bold"
                                    value={localTexts.titleSaludable || ''}
                                    onChange={(e) => setLocalTexts({ ...localTexts, titleSaludable: e.target.value })}
                                  />
                                </div>
                              </div>
                              <div className="space-y-1">
                                <label className="text-[9px] font-bold text-slate-400 block">Parte 3 (Cierre)</label>
                                <input
                                  type="text"
                                  className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs"
                                  value={localTexts.titlePart3 || ''}
                                  onChange={(e) => setLocalTexts({ ...localTexts, titlePart3: e.target.value })}
                                />
                              </div>
                            </div>

                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-slate-500 uppercase">Subtítulo Descriptivo Hero</label>
                              <textarea
                                rows={4}
                                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none"
                                value={localTexts.heroSubtitle || ''}
                                onChange={(e) => setLocalTexts({ ...localTexts, heroSubtitle: e.target.value })}
                                required
                              />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-rose-50/20 p-3 rounded-2xl border border-pink-100/30">
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-500 uppercase">Título de Bienvenida</label>
                                <input
                                  type="text"
                                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs"
                                  value={localTexts.heroWelcomeTitle || ''}
                                  onChange={(e) => setLocalTexts({ ...localTexts, heroWelcomeTitle: e.target.value })}
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-500 uppercase">Cita de Bienvenida</label>
                                <textarea
                                  rows={2}
                                  className="w-full px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs"
                                  value={localTexts.heroWelcomeQuote || ''}
                                  onChange={(e) => setLocalTexts({ ...localTexts, heroWelcomeQuote: e.target.value })}
                                />
                              </div>
                            </div>
                          </div>
                        )}

                        {textsSection === 'backstory' && (
                          <div className="space-y-3.5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-500 uppercase">Título de la Biografía</label>
                                <input
                                  type="text"
                                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-serif font-bold text-rose-600"
                                  value={localTexts.storyTitle || ''}
                                  onChange={(e) => setLocalTexts({ ...localTexts, storyTitle: e.target.value })}
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-500 uppercase">Subtítulo de la Biografía</label>
                                <input
                                  type="text"
                                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                                  value={localTexts.storySubtitle || ''}
                                  onChange={(e) => setLocalTexts({ ...localTexts, storySubtitle: e.target.value })}
                                />
                              </div>
                            </div>

                            <div className="space-y-3">
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-500 uppercase">Párrafo 1 (Presentación)</label>
                                <textarea
                                  rows={3}
                                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                                  value={localTexts.storyParagraph1 || ''}
                                  onChange={(e) => setLocalTexts({ ...localTexts, storyParagraph1: e.target.value })}
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-500 uppercase">Párrafo 2 (El Crecimiento)</label>
                                <textarea
                                  rows={4}
                                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                                  value={localTexts.storyParagraph2 || ''}
                                  onChange={(e) => setLocalTexts({ ...localTexts, storyParagraph2: e.target.value })}
                                />
                              </div>
                              <div className="space-y-1 bg-[#cee9be]/15 p-2.5 rounded-2xl border border-[#cee9be]/42">
                                <label className="text-[10px] font-bold text-green-700 uppercase">Párrafo 3 (Filtro Fitness Destacado en Verde)</label>
                                <textarea
                                  rows={3.5}
                                  className="w-full mt-1 px-3 py-1.5 bg-white rounded-xl border border-slate-200 text-xs"
                                  value={localTexts.storyParagraph3 || ''}
                                  onChange={(e) => setLocalTexts({ ...localTexts, storyParagraph3: e.target.value })}
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-500 uppercase">Párrafo 4 (Sueño & Despedida Dulce)</label>
                                <textarea
                                  rows={3}
                                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                                  value={localTexts.storyParagraph4 || ''}
                                  onChange={(e) => setLocalTexts({ ...localTexts, storyParagraph4: e.target.value })}
                                />
                              </div>
                            </div>
                          </div>
                        )}

                        {textsSection === 'footer' && (
                          <div className="space-y-3.5">
                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-slate-500 uppercase">Lema de Marca en el Footer</label>
                              <textarea
                                rows={2.5}
                                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                                value={localTexts.footerAboutText || ''}
                                onChange={(e) => setLocalTexts({ ...localTexts, footerAboutText: e.target.value })}
                              />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-500 uppercase">Dirección / Localización</label>
                                <input
                                  type="text"
                                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                                  value={localTexts.footerAddress || ''}
                                  onChange={(e) => setLocalTexts({ ...localTexts, footerAddress: e.target.value })}
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-500 uppercase">Aviso de Anticipación</label>
                                <input
                                  type="text"
                                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                                  value={localTexts.footerDeliveryNotice || ''}
                                  onChange={(e) => setLocalTexts({ ...localTexts, footerDeliveryNotice: e.target.value })}
                                />
                              </div>
                            </div>

                            <div className="border border-slate-200/55 rounded-2xl p-3.5 bg-slate-50/50 space-y-3">
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-500 uppercase font-semibold">Título de Valores</label>
                                <input
                                  type="text"
                                  className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs font-bold text-slate-800"
                                  value={localTexts.footerValuesTitle || ''}
                                  onChange={(e) => setLocalTexts({ ...localTexts, footerValuesTitle: e.target.value })}
                                />
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                <div className="space-y-0.5">
                                  <label className="text-[8px] font-bold text-slate-400">Valor 1</label>
                                  <input
                                    type="text"
                                    className="w-full px-2.5 py-1.5 bg-white rounded-lg border border-slate-200 text-xs"
                                    value={localTexts.footerValue1 || ''}
                                    onChange={(e) => setLocalTexts({ ...localTexts, footerValue1: e.target.value })}
                                  />
                                </div>
                                <div className="space-y-0.5">
                                  <label className="text-[8px] font-bold text-slate-400">Valor 2</label>
                                  <input
                                    type="text"
                                    className="w-full px-2.5 py-1.5 bg-white rounded-lg border border-slate-200 text-xs"
                                    value={localTexts.footerValue2 || ''}
                                    onChange={(e) => setLocalTexts({ ...localTexts, footerValue2: e.target.value })}
                                  />
                                </div>
                                <div className="space-y-0.5">
                                  <label className="text-[8px] font-bold text-slate-400">Valor 3</label>
                                  <input
                                    type="text"
                                    className="w-full px-2.5 py-1.5 bg-white rounded-lg border border-slate-200 text-xs"
                                    value={localTexts.footerValue3 || ''}
                                    onChange={(e) => setLocalTexts({ ...localTexts, footerValue3: e.target.value })}
                                  />
                                </div>
                                <div className="space-y-0.5">
                                  <label className="text-[8px] font-bold text-slate-400">Valor 4</label>
                                  <input
                                    type="text"
                                    className="w-full px-2.5 py-1.5 bg-white rounded-lg border border-slate-200 text-xs"
                                    value={localTexts.footerValue4 || ''}
                                    onChange={(e) => setLocalTexts({ ...localTexts, footerValue4: e.target.value })}
                                  />
                                </div>
                                <div className="space-y-0.5 sm:col-span-2">
                                  <label className="text-[8px] font-bold text-slate-400">Valor 5</label>
                                  <input
                                    type="text"
                                    className="w-full px-2.5 py-1.5 bg-white rounded-lg border border-slate-200 text-xs"
                                    value={localTexts.footerValue5 || ''}
                                    onChange={(e) => setLocalTexts({ ...localTexts, footerValue5: e.target.value })}
                                  />
                                </div>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-pink-50/20 p-3 rounded-2xl border border-pink-150/30">
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-500 uppercase">Título Canales de Venta</label>
                                <input
                                  type="text"
                                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold"
                                  value={localTexts.footerArleneChannels || ''}
                                  onChange={(e) => setLocalTexts({ ...localTexts, footerArleneChannels: e.target.value })}
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-500 uppercase font-mono">Subtítulo Canales de Venta</label>
                                <textarea
                                  rows={1.5}
                                  className="w-full px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs"
                                  value={localTexts.footerChannelsSubtitle || ''}
                                  onChange={(e) => setLocalTexts({ ...localTexts, footerChannelsSubtitle: e.target.value })}
                                />
                              </div>
                            </div>

                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-[#ff0063] uppercase">El Sueño a Futuro (Frase con Estrella)</label>
                              <input
                                type="text"
                                className="w-full px-3 py-2 rounded-xl bg-pink-50/42 border border-pink-100 text-xs text-slate-800 font-semibold"
                                value={localTexts.footerDreamText || ''}
                                onChange={(e) => setLocalTexts({ ...localTexts, footerDreamText: e.target.value })}
                              />
                            </div>
                          </div>
                        )}

                        <div className="pt-3 border-t border-slate-100 flex gap-2">
                          <button
                            type="button"
                            onClick={loadLandingTexts}
                            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-xl text-xs cursor-pointer transition"
                          >
                            Recargar Originales
                          </button>
                          <button
                            type="submit"
                            disabled={isSaving}
                            className="flex-grow bg-[#ff0063] hover:bg-[#ff0063]/90 text-white font-bold py-2 rounded-xl text-xs uppercase tracking-wider shadow flex items-center justify-center gap-1.5 disabled:bg-slate-300 cursor-pointer transition"
                          >
                            {isSaving ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                Guardando Cambios...
                              </>
                            ) : (
                              'Guardar Cambios de Textos'
                            )}
                          </button>
                        </div>
                      </form>
                    ) : (
                      <div className="flex flex-col items-center justify-center p-12 bg-white rounded-3xl border border-slate-200 shadow-sm space-y-4">
                        <Loader2 className="w-8 h-8 animate-spin text-[#ff0063]" />
                        <p className="text-xs text-slate-400 font-sans font-medium text-center">
                          Cargando textos editables de la landing en tiempo real...
                        </p>
                      </div>
                    )
                  ) : editingCategory ? (
                    // CATEGORIES EDIT FORM
                    <form onSubmit={handleSaveCategory} className="space-y-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm animate-fade-in">
                      <div className="flex justify-between items-center border-b border-rose-50 pb-3">
                        <h4 className="font-serif text-sm font-bold text-slate-800 uppercase tracking-wide">
                          {editingCategory.id ? `Editar: ${editingCategory.name}` : 'Nueva Categoría de Postres'}
                        </h4>
                        <button
                          type="button"
                          onClick={() => setEditingCategory(null)}
                          className="text-xs text-slate-400 hover:text-slate-600 font-bold"
                        >
                          Cancelar
                        </button>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Nombre de Categoría</label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-1 focus:ring-[#ff0063]"
                          value={editingCategory.name || ''}
                          onChange={(e) => setEditingCategory({ ...editingCategory, name: e.target.value })}
                          required
                          placeholder="Ej: Tortas Clásicas"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Descripción o Lema descriptivo</label>
                        <textarea
                          rows={3}
                          className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-1 focus:ring-[#ff0063]"
                          value={editingCategory.description || ''}
                          onChange={(e) => setEditingCategory({ ...editingCategory, description: e.target.value })}
                          placeholder="Tradiciones dulces con el toque de Mendoza..."
                        />
                      </div>

                      {editingCategory.id && (
                        <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl text-[11px] text-slate-600 font-sans">
                          📌 El identificador único único en base de datos es: <strong className="font-mono">{editingCategory.id}</strong>. No puede ser alterado directamente para salvaguardar la coherencia interna de los pasteles existentes.
                        </div>
                      )}

                      <div className="pt-2">
                        <button
                          type="submit"
                          disabled={isSaving}
                          className="w-full bg-[#ff0063] hover:bg-[#ff0063]/90 text-white font-bold py-2.5 rounded-xl text-xs uppercase tracking-wider shadow flex items-center justify-center gap-1.5 disabled:bg-slate-300 shadow-sm"
                        >
                          {isSaving ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              Guardando Categoría...
                            </>
                          ) : (
                            'Guardar Categoría'
                          )}
                        </button>
                      </div>
                    </form>
                  ) : (
                    // INTRO PANEL/NO SELECTION
                    <div className="text-center py-16 px-4 bg-white rounded-3xl border border-slate-200/60 shadow-sm space-y-4">
                      <div className="w-14 h-14 rounded-full bg-[#ff0063]/5 text-[#ff0063] flex items-center justify-center mx-auto shadow-sm">
                        <Settings className="w-6 h-6 animate-spin-slow" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-serif text-base font-bold text-slate-800">Menú Administrativo Desbloqueado</h4>
                        <p className="text-slate-400 text-xs leading-relaxed max-w-sm mx-auto font-sans">
                          Seleccioná un elemento de la columna izquierda para editarlo o utilizá las opciones superiores para agregar nuevas categorías o recetas deliciosas.
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 max-w-xs mx-auto grid grid-cols-2 gap-2 text-center">
                        <button
                          onClick={handleInitAddProduct}
                          className="py-2.5 px-3 rounded-xl bg-slate-900 text-[#dfff3d] font-bold text-xs hover:bg-slate-800 cursor-pointer"
                        >
                          + Nuevo Producto
                        </button>
                        <button
                          onClick={handleInitAddCategory}
                          className="py-2.5 px-3 rounded-xl bg-slate-900 text-[#dfff3d] font-bold text-xs hover:bg-slate-800 cursor-pointer"
                        >
                          + Nueva Categoría
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer warning */}
                <div className="mt-8 pt-4 border-t border-slate-200 text-stone-400 text-[10px] flex items-center gap-1.5 font-sans whitespace-nowrap shrink-0 justify-center">
                  <ShieldAlert className="w-3.5 h-3.5 text-yellow-500 fill-yellow-100 shrink-0" />
                  <span>Todos los cambios afectan en tiempo real a los clientes y persisten permanentemente.</span>
                </div>

              </div>

            </div>
          </>
        )}

      </div>

      {/* Modern Custom Confirmation Dialog Overlay */}
      <AnimatePresence>
        {deleteTarget && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl border border-rose-100 space-y-4 text-center"
            >
              <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto shadow-inner">
                <Trash2 className="w-6 h-6 animate-pulse" />
              </div>
              <div className="space-y-1.5">
                <h4 className="font-serif text-lg font-black text-slate-800 leading-tight">¿Confirmás la eliminación?</h4>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Estás por eliminar {deleteTarget.type === 'product' ? 'el postre' : 'la categoría'}{' '}
                  <strong className="text-slate-800 font-bold">"{deleteTarget.name}"</strong> por completo del sistema. Esta acción repercutirá de inmediato en los clientes.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setDeleteTarget(null)}
                  className="py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold transition text-xs cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    const target = deleteTarget;
                    setDeleteTarget(null);
                    if (target.type === 'product') {
                      await executeDeleteProduct(target.id);
                    } else {
                      await executeDeleteCategory(target.id);
                    }
                  }}
                  className="py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold transition text-xs shadow hover:shadow-md cursor-pointer"
                >
                  Sí, eliminar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
