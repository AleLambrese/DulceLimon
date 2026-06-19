import React, { useEffect, useMemo, useState } from 'react';
import { Category, Product, LandingTexts, BusinessSettings } from '../types';
import { API_BASE } from '../config';
import { Check, Loader2, Lock, Plus, Save, ShieldAlert, Trash2, X } from 'lucide-react';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  categories: Category[];
  products: Product[];
  onRefreshData: () => Promise<void>;
}

type Tab = 'products' | 'categories' | 'texts' | 'settings';

const blankProduct: Partial<Product> = {
  name: '',
  description: '',
  category: '',
  isFitness: false,
  onDemandOnly: false,
  image: '',
  priceText: '',
};

function linesToArray(value: string): string[] | undefined {
  const rows = value
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean);
  return rows.length ? rows : undefined;
}

function linesToPrices(value: string): number[] | undefined {
  const rows = value
    .split('\n')
    .map((item) => Number(item.trim()))
    .filter((item) => Number.isFinite(item) && item >= 0);
  return rows.length ? rows : undefined;
}

export default function AdminPanel({
  isOpen,
  onClose,
  categories,
  products,
  onRefreshData,
}: AdminPanelProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [authError, setAuthError] = useState('');
  const [asyncError, setAsyncError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [activeTab, setActiveTab] = useState<Tab>('products');

  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [productSizes, setProductSizes] = useState('');
  const [productPrices, setProductPrices] = useState('');
  const [productOptions, setProductOptions] = useState('');

  const [editingCategory, setEditingCategory] = useState<Partial<Category> | null>(null);
  const [localTexts, setLocalTexts] = useState<LandingTexts | null>(null);
  const [settings, setSettings] = useState<BusinessSettings | null>(null);

  const sortedProducts = useMemo(
    () => [...products].sort((a, b) => a.name.localeCompare(b.name)),
    [products]
  );

  useEffect(() => {
    if (!isOpen) return;

    const checkSession = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/auth/me`, { credentials: 'include' });
        setIsAuthenticated(res.ok);
      } catch {
        setIsAuthenticated(false);
      }
    };

    checkSession();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !isAuthenticated) return;
    if (activeTab === 'texts') loadLandingTexts();
    if (activeTab === 'settings') loadSettings();
  }, [isOpen, isAuthenticated, activeTab]);

  const resetMessages = () => {
    setAsyncError('');
    setSuccessMsg('');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsVerifying(true);
    setAuthError('');

    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Credenciales invalidas.');
      setIsAuthenticated(true);
      setPassword('');
    } catch (err: any) {
      setAuthError(err.message || 'No se pudo iniciar sesion.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleLogout = async () => {
    await fetch(`${API_BASE}/api/auth/logout`, {
      method: 'POST',
      credentials: 'include',
    });
    setIsAuthenticated(false);
    setPassword('');
  };

  const loadLandingTexts = async () => {
    resetMessages();
    const res = await fetch(`${API_BASE}/api/landing-texts`);
    if (res.ok) setLocalTexts(await res.json());
  };

  const loadSettings = async () => {
    resetMessages();
    const res = await fetch(`${API_BASE}/api/settings`);
    if (res.ok) setSettings(await res.json());
  };

  const beginProductEdit = (product?: Product) => {
    const next = product || { ...blankProduct, category: categories[0]?.id || '' };
    setEditingProduct(next);
    setProductSizes((next.sizes || []).join('\n'));
    setProductPrices((next.prices || []).map(String).join('\n'));
    setProductOptions((next.options || []).join('\n'));
    resetMessages();
  };

  const saveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    setIsSaving(true);
    resetMessages();

    const payload = {
      ...editingProduct,
      sizes: linesToArray(productSizes),
      prices: linesToPrices(productPrices),
      options: linesToArray(productOptions),
      minimumQuantity: editingProduct.minimumQuantity || undefined,
    };

    const isExisting = Boolean(editingProduct.id);
    const url = isExisting ? `${API_BASE}/api/products/${editingProduct.id}` : `${API_BASE}/api/products`;
    const method = isExisting ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'No se pudo guardar el producto.');
      setSuccessMsg(isExisting ? 'Producto actualizado.' : 'Producto creado.');
      setEditingProduct(null);
      await onRefreshData();
    } catch (err: any) {
      setAsyncError(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const deleteProduct = async (product: Product) => {
    if (!window.confirm(`Eliminar "${product.name}"?`)) return;
    setIsSaving(true);
    resetMessages();
    try {
      const res = await fetch(`${API_BASE}/api/products/${product.id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('No se pudo eliminar el producto.');
      setSuccessMsg('Producto eliminado.');
      await onRefreshData();
    } catch (err: any) {
      setAsyncError(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const saveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCategory?.name) return;
    setIsSaving(true);
    resetMessages();

    const isExisting = Boolean(editingCategory.id);
    const url = isExisting ? `${API_BASE}/api/categories/${editingCategory.id}` : `${API_BASE}/api/categories`;
    const method = isExisting ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(editingCategory),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'No se pudo guardar la categoria.');
      setSuccessMsg(isExisting ? 'Categoria actualizada.' : 'Categoria creada.');
      setEditingCategory(null);
      await onRefreshData();
    } catch (err: any) {
      setAsyncError(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const deleteCategory = async (category: Category) => {
    if (!window.confirm(`Eliminar categoria "${category.name}"? Los productos pasaran a otros.`)) return;
    setIsSaving(true);
    resetMessages();
    try {
      const res = await fetch(`${API_BASE}/api/categories/${category.id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'No se pudo eliminar la categoria.');
      setSuccessMsg('Categoria eliminada.');
      await onRefreshData();
    } catch (err: any) {
      setAsyncError(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const saveLandingTexts = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!localTexts) return;
    setIsSaving(true);
    resetMessages();
    try {
      const res = await fetch(`${API_BASE}/api/landing-texts`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(localTexts),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'No se pudieron guardar los textos.');
      setSuccessMsg('Textos actualizados.');
      await onRefreshData();
    } catch (err: any) {
      setAsyncError(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setIsSaving(true);
    resetMessages();
    try {
      const res = await fetch(`${API_BASE}/api/settings`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'No se pudo guardar la configuracion.');
      setSettings(data.data);
      setSuccessMsg('Configuracion actualizada.');
      await onRefreshData();
    } catch (err: any) {
      setAsyncError(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleImageFile = (file?: File) => {
    if (!file || !editingProduct) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setEditingProduct({ ...editingProduct, image: reader.result as string });
    };
    reader.readAsDataURL(file);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm p-4 sm:p-6 md:p-8 flex items-center justify-center">
      <div className="relative w-full max-w-6xl bg-white rounded-2xl overflow-hidden shadow-2xl border border-rose-100 flex flex-col max-h-[90vh]">
        <div className="bg-slate-950 px-6 py-5 flex justify-between items-center text-white shrink-0">
          <div>
            <h2 className="font-serif text-xl font-bold">Panel Administrativo</h2>
            <p className="text-xs text-slate-400">Dulce Limon · gestion segura</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full w-8 h-8 bg-slate-900 hover:bg-rose-600 text-slate-300 hover:text-white flex items-center justify-center"
            title="Cerrar panel"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {!isAuthenticated ? (
          <div className="flex-grow p-8 sm:p-12 flex flex-col items-center justify-center max-w-md mx-auto text-center space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-rose-50 flex items-center justify-center text-[#ff0063]">
              <Lock className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-serif text-2xl font-black text-slate-800">Acceso Restringido</h3>
              <p className="text-xs text-slate-500 mt-2">
                Inicia sesion con el usuario administrador para gestionar productos, textos y datos del negocio.
              </p>
            </div>
            <form onSubmit={handleLogin} className="w-full space-y-3">
              <input
                type="email"
                placeholder="admin@dulcelimon.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-center text-sm focus:outline-none focus:ring-2 focus:ring-[#ff0063]/40"
                required
                autoFocus
              />
              <input
                type="password"
                placeholder="Contrasena"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-center text-sm focus:outline-none focus:ring-2 focus:ring-[#ff0063]/40"
                required
              />
              {authError && <Alert type="error" message={authError} />}
              <button
                type="submit"
                disabled={isVerifying}
                className="w-full bg-[#ff0063] hover:bg-[#ff0063]/90 text-white font-bold py-3 px-6 rounded-xl text-xs uppercase tracking-wide flex items-center justify-center gap-2 disabled:bg-slate-300"
              >
                {isVerifying && <Loader2 className="w-4 h-4 animate-spin" />}
                Entrar al dashboard
              </button>
            </form>
          </div>
        ) : (
          <>
            <div className="bg-slate-50 border-b border-slate-200 px-6 py-3 flex flex-wrap justify-between items-center gap-3 shrink-0">
              <div className="flex flex-wrap gap-2">
                <TabButton active={activeTab === 'products'} onClick={() => setActiveTab('products')}>
                  Productos ({products.length})
                </TabButton>
                <TabButton active={activeTab === 'categories'} onClick={() => setActiveTab('categories')}>
                  Categorias ({categories.length})
                </TabButton>
                <TabButton active={activeTab === 'texts'} onClick={() => setActiveTab('texts')}>
                  Textos
                </TabButton>
                <TabButton active={activeTab === 'settings'} onClick={() => setActiveTab('settings')}>
                  Settings
                </TabButton>
              </div>
              <button onClick={handleLogout} className="text-xs font-bold text-rose-600 hover:underline">
                Cerrar sesion
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-5 space-y-4">
              {asyncError && <Alert type="error" message={asyncError} />}
              {successMsg && <Alert type="success" message={successMsg} />}

              {activeTab === 'products' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-5 space-y-3">
                    <div className="flex justify-between items-center">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Productos</h3>
                      <button onClick={() => beginProductEdit()} className="IconButton bg-emerald-600 text-white">
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="space-y-2">
                      {sortedProducts.map((product) => (
                        <button
                          key={product.id}
                          onClick={() => beginProductEdit(product)}
                          className="w-full p-3 rounded-xl border border-slate-200 hover:border-rose-200 hover:bg-rose-50/30 text-left flex gap-3 items-center"
                        >
                          <img src={product.image || ''} alt="" className="w-12 h-12 rounded-lg object-cover bg-slate-100" />
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-slate-800 truncate">{product.name}</div>
                            <div className="text-[10px] text-slate-400 truncate">{product.category}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="lg:col-span-7">
                    {editingProduct ? (
                      <form onSubmit={saveProduct} className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
                        <div className="flex justify-between items-center">
                          <h3 className="font-serif text-lg font-bold text-slate-800">
                            {editingProduct.id ? 'Editar producto' : 'Nuevo producto'}
                          </h3>
                          {editingProduct.id && (
                            <button type="button" onClick={() => deleteProduct(editingProduct as Product)} className="text-rose-600">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                        <Input label="Nombre" value={editingProduct.name || ''} onChange={(value) => setEditingProduct({ ...editingProduct, name: value })} />
                        <Textarea label="Descripcion" value={editingProduct.description || ''} onChange={(value) => setEditingProduct({ ...editingProduct, description: value })} />
                        <label className="FieldLabel">Categoria</label>
                        <select
                          value={editingProduct.category || categories[0]?.id || ''}
                          onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                          className="Field"
                          required
                        >
                          {categories.map((category) => (
                            <option key={category.id} value={category.id}>
                              {category.name}
                            </option>
                          ))}
                        </select>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <Textarea label="Medidas (una por linea)" value={productSizes} onChange={setProductSizes} />
                          <Textarea label="Precios (uno por linea)" value={productPrices} onChange={setProductPrices} />
                        </div>
                        <Textarea label="Opciones (una por linea)" value={productOptions} onChange={setProductOptions} />
                        <Input label="Texto de precio manual" value={editingProduct.priceText || ''} onChange={(value) => setEditingProduct({ ...editingProduct, priceText: value })} />
                        <Input label="Imagen URL o base64" value={editingProduct.image || ''} onChange={(value) => setEditingProduct({ ...editingProduct, image: value })} />
                        <input type="file" accept="image/*" onChange={(e) => handleImageFile(e.target.files?.[0])} className="text-xs" />
                        <label className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                          <input
                            type="checkbox"
                            checked={Boolean(editingProduct.isFitness)}
                            onChange={(e) => setEditingProduct({ ...editingProduct, isFitness: e.target.checked })}
                          />
                          Linea fitness
                        </label>
                        <label className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                          <input
                            type="checkbox"
                            checked={Boolean(editingProduct.onDemandOnly)}
                            onChange={(e) => setEditingProduct({ ...editingProduct, onDemandOnly: e.target.checked })}
                          />
                          Cotizacion manual
                        </label>
                        <SaveButton isSaving={isSaving} />
                      </form>
                    ) : (
                      <EmptyState message="Selecciona un producto o crea uno nuevo." />
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'categories' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-5 space-y-3">
                    <div className="flex justify-between items-center">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Categorias</h3>
                      <button onClick={() => setEditingCategory({ name: '', description: '' })} className="IconButton bg-emerald-600 text-white">
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    {categories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => setEditingCategory({ ...category })}
                        className="w-full p-3 rounded-xl border border-slate-200 hover:border-rose-200 text-left"
                      >
                        <div className="text-xs font-bold text-slate-800">{category.name}</div>
                        <div className="text-[10px] text-slate-400">{category.id}</div>
                      </button>
                    ))}
                  </div>
                  <div className="lg:col-span-7">
                    {editingCategory ? (
                      <form onSubmit={saveCategory} className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
                        <div className="flex justify-between items-center">
                          <h3 className="font-serif text-lg font-bold text-slate-800">
                            {editingCategory.id ? 'Editar categoria' : 'Nueva categoria'}
                          </h3>
                          {editingCategory.id && (
                            <button type="button" onClick={() => deleteCategory(editingCategory as Category)} className="text-rose-600">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                        <Input label="Nombre" value={editingCategory.name || ''} onChange={(value) => setEditingCategory({ ...editingCategory, name: value })} />
                        <Textarea label="Descripcion" value={editingCategory.description || ''} onChange={(value) => setEditingCategory({ ...editingCategory, description: value })} />
                        <SaveButton isSaving={isSaving} />
                      </form>
                    ) : (
                      <EmptyState message="Selecciona una categoria o crea una nueva." />
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'texts' && (
                localTexts ? (
                  <form onSubmit={saveLandingTexts} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(localTexts).map(([key, value]) => (
                      <Textarea
                        key={key}
                        label={key}
                        value={String(value)}
                        onChange={(next) => setLocalTexts({ ...localTexts, [key]: next })}
                      />
                    ))}
                    <div className="md:col-span-2">
                      <SaveButton isSaving={isSaving} />
                    </div>
                  </form>
                ) : (
                  <EmptyState message="Cargando textos..." />
                )
              )}

              {activeTab === 'settings' && (
                settings ? (
                  <form onSubmit={saveSettings} className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
                    <Input label="Marca" value={settings.brandName || ''} onChange={(value) => setSettings({ ...settings, brandName: value })} />
                    <Input label="WhatsApp internacional sin +" value={settings.whatsappNumber || ''} onChange={(value) => setSettings({ ...settings, whatsappNumber: value })} />
                    <Input label="Instagram URL" value={settings.instagramUrl || ''} onChange={(value) => setSettings({ ...settings, instagramUrl: value })} />
                    <Input label="Instagram usuario" value={settings.instagramUser || ''} onChange={(value) => setSettings({ ...settings, instagramUser: value })} />
                    <Input label="Direccion" value={settings.address || ''} onChange={(value) => setSettings({ ...settings, address: value })} />
                    <Input label="Aviso de pedidos" value={settings.deliveryNotice || ''} onChange={(value) => setSettings({ ...settings, deliveryNotice: value })} />
                    <SaveButton isSaving={isSaving} />
                  </form>
                ) : (
                  <EmptyState message="Cargando configuracion..." />
                )
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Alert({ type, message }: { type: 'error' | 'success'; message: string }) {
  const isError = type === 'error';
  return (
    <div className={`rounded-xl text-xs py-2 px-3 flex items-center gap-2 border ${isError ? 'bg-red-50 text-red-700 border-red-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'}`}>
      {isError ? <ShieldAlert className="w-4 h-4" /> : <Check className="w-4 h-4" />}
      <span>{message}</span>
    </div>
  );
}

function TabButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`py-2 px-4 rounded-xl text-xs font-semibold transition ${active ? 'bg-[#ff0063] text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'}`}
    >
      {children}
    </button>
  );
}

function Input({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block space-y-1">
      <span className="FieldLabel">{label}</span>
      <input value={value} onChange={(e) => onChange(e.target.value)} className="Field" />
    </label>
  );
}

function Textarea({ label, value, onChange }: { key?: React.Key; label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block space-y-1">
      <span className="FieldLabel">{label}</span>
      <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={4} className="Field resize-y" />
    </label>
  );
}

function SaveButton({ isSaving }: { isSaving: boolean }) {
  return (
    <button
      type="submit"
      disabled={isSaving}
      className="w-full bg-[#ff0063] hover:bg-[#ff0063]/90 text-white font-bold py-3 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 disabled:bg-slate-300"
    >
      {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
      Guardar cambios
    </button>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="text-center py-16 px-4 bg-white rounded-2xl border border-slate-200 text-sm text-slate-400">
      {message}
    </div>
  );
}
