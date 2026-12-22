import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Pencil,
  Plus,
  Power,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import { PORTAL_CATEGORIES } from '../../data/products';
import { useStore } from '../../context/StoreContext';
import type { Product, ProductVariant } from '../../types';

const IMAGE_PRESETS = [
  { label: 'Dish Wash', url: '/images/product-dishwash.jpg' },
  { label: 'Sneaker', url: '/images/product-sneaker.jpg' },
  { label: 'Serum', url: '/images/product-serum.jpg' },
  { label: 'Speaker', url: '/images/product-speaker.jpg' },
  { label: 'Coffee', url: '/images/product-coffee.jpg' },
  { label: 'Tumbler', url: '/images/product-tumbler.jpg' },
];

interface AdminProductsProps {
  externalOpenCreate?: boolean;
  onExternalHandled?: () => void;
}

export function AdminProducts({ externalOpenCreate, onExternalHandled }: AdminProductsProps) {
  const { products, upsertProduct, toggleProductEnabled, deleteProduct } = useStore();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'hidden'>('all');

  const [editing, setEditing] = useState<Product | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<Product | null>(null);

  // Form state
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('Ready To Scale Essentials');
  const [category, setCategory] = useState('Home Care');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(IMAGE_PRESETS[0].url);
  const [stock, setStock] = useState('100');
  const [enabled, setEnabled] = useState(true);
  const [variants, setVariants] = useState<ProductVariant[]>([
    { label: '250g', price: 50, compareAt: 65, sku: '' },
  ]);

  const openCreate = () => {
    setEditing(null);
    setName('');
    setBrand('Ready To Scale Essentials');
    setCategory('Home Care');
    setTagline('');
    setDescription('');
    setImage(IMAGE_PRESETS[0].url);
    setStock('100');
    setEnabled(true);
    setVariants([{ label: '250g', price: 199, compareAt: 249, sku: `RTS-${Date.now().toString().slice(-4)}` }]);
    setModalOpen(true);
  };

  useEffect(() => {
    if (externalOpenCreate) {
      openCreate();
      onExternalHandled?.();
    }
  }, [externalOpenCreate, onExternalHandled]);

  const openEdit = (product: Product) => {
    setEditing(product);
    setName(product.name);
    setBrand(product.brand);
    setCategory(product.category);
    setTagline(product.tagline);
    setDescription(product.description);
    setImage(product.image);
    setStock(String(product.stock));
    setEnabled(product.enabled !== false);
    setVariants(product.variants.map((v) => ({ ...v })));
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error('Product name is required.');
      return;
    }
    const cleanVariants = variants
      .filter((v) => v.label.trim() && Number(v.price) > 0)
      .map((v) => ({
        label: v.label.trim(),
        price: Number(v.price),
        compareAt: v.compareAt ? Number(v.compareAt) : undefined,
        sku: v.sku?.trim() || undefined,
      }));
    if (cleanVariants.length === 0) {
      toast.error('Add at least one valid variant with price > 0.');
      return;
    }

    const payload: Product = editing
      ? {
          ...editing,
          name: name.trim(),
          brand: brand.trim() || 'Ready To Scale',
          category,
          tagline: tagline.trim() || description.trim().slice(0, 60),
          description: description.trim() || tagline.trim(),
          image,
          stock: Math.max(0, Number(stock) || 0),
          enabled,
          variants: cleanVariants,
        }
      : {
          id: `prod-${Date.now()}`,
          name: name.trim(),
          brand: brand.trim() || 'Ready To Scale',
          category,
          collection: 'New Arrivals',
          tagline: tagline.trim() || 'Added via Admin Console',
          description: description.trim() || tagline.trim() || 'Published from Admin Console.',
          image,
          badge: 'New',
          rating: 5.0,
          reviews: 0,
          stock: Math.max(0, Number(stock) || 0),
          enabled,
          isNew: true,
          isLiveAdded: true,
          variants: cleanVariants,
          highlights: ['Managed live via Admin Console', 'Instant storefront sync'],
          specs: [
            { label: 'Category', value: category },
            { label: 'Stock', value: `${Math.max(0, Number(stock) || 0)} units` },
          ],
          customerReviews: [],
        };

    upsertProduct(payload);
    toast.success(editing ? `Updated "${payload.name}"` : `Added "${payload.name}" to storefront`);
    setModalOpen(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const catOk = categoryFilter === 'All' || p.category === categoryFilter;
      const statusOk =
        statusFilter === 'all'
          ? true
          : statusFilter === 'active'
            ? p.enabled !== false
            : p.enabled === false;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.variants.some((v) => v.sku?.toLowerCase().includes(q));
      return catOk && statusOk && qOk;
    });
  }, [categoryFilter, products, search, statusFilter]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
            Catalog · {products.length} total SKUs
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
            Product Management
          </h1>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap bg-[#111111] px-5 text-xs font-semibold text-white hover:bg-neutral-800 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Add Product
        </button>
      </div>

      {/* Filter Bar */}
      <div className="grid gap-3 border border-neutral-200 bg-white p-4 sm:grid-cols-[1fr_auto_auto]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <label htmlFor="admin-prod-search" className="sr-only">
            Search products
          </label>
          <input
            id="admin-prod-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by product name, category, or SKU…"
            className="w-full border border-neutral-300 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-[#111111]"
          />
        </div>
        <select
          aria-label="Filter by category"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="min-h-[38px] border border-neutral-300 bg-white px-3 text-xs font-semibold text-[#111111] outline-none focus:border-[#111111] cursor-pointer"
        >
          {PORTAL_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c === 'All' ? 'All Categories' : c}
            </option>
          ))}
        </select>
        <select
          aria-label="Filter by visibility"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | 'active' | 'hidden')}
          className="min-h-[38px] border border-neutral-300 bg-white px-3 text-xs font-semibold text-[#111111] outline-none focus:border-[#111111] cursor-pointer"
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="hidden">Hidden</option>
        </select>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto border border-neutral-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-neutral-200 bg-[#f5f5f7] text-[11px] font-semibold uppercase tracking-[0.1em] text-neutral-600">
            <tr>
              <th className="px-5 py-3.5">Product</th>
              <th className="px-4 py-3.5">Category</th>
              <th className="px-4 py-3.5">Variants &amp; Price</th>
              <th className="px-4 py-3.5">Stock</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {filtered.map((product) => {
              const active = product.enabled !== false;
              return (
                <tr key={product.id} className="hover:bg-[#f5f5f7]/45 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-12 w-12 shrink-0 object-cover bg-[#f5f5f7]"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[#111111]">{product.name}</p>
                        <p className="truncate font-mono text-[11px] text-neutral-500">
                          {product.variants[0]?.sku || product.id}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-neutral-600 whitespace-nowrap">
                    {product.category}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-neutral-700">
                    <div className="space-y-0.5 tabular-nums">
                      {product.variants.slice(0, 2).map((v) => (
                        <p key={v.label}>
                          {v.label}: <span className="font-semibold text-[#111111]">₹{v.price.toLocaleString('en-IN')}</span>
                        </p>
                      ))}
                      {product.variants.length > 2 && (
                        <p className="text-neutral-400">+{product.variants.length - 2} more</p>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs tabular-nums">
                    <span className={product.stock < 15 ? 'font-semibold text-[#b91c1c]' : 'text-neutral-700'}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => toggleProductEnabled(product.id)}
                      aria-label={active ? `Hide ${product.name}` : `Enable ${product.name}`}
                      className={`inline-flex items-center gap-1.5 border px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                        active
                          ? 'border-emerald-200 bg-emerald-50 text-[#047857]'
                          : 'border-neutral-300 bg-neutral-100 text-neutral-600'
                      }`}
                    >
                      <Power className="h-3 w-3" />
                      {active ? 'Active' : 'Hidden'}
                    </button>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(product)}
                        className="inline-flex min-h-[34px] items-center gap-1 border border-neutral-300 bg-white px-3 text-xs font-semibold text-[#111111] hover:border-[#111111] cursor-pointer"
                      >
                        <Pencil className="h-3 w-3" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(product)}
                        aria-label={`Delete ${product.name}`}
                        className="inline-flex min-h-[34px] items-center gap-1 border border-[#b91c1c]/35 bg-white px-3 text-xs font-semibold text-[#b91c1c] hover:bg-[#b91c1c] hover:text-white cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3" />
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="grid grid-cols-1 gap-3 md:hidden">
        {filtered.map((product) => {
          const active = product.enabled !== false;
          return (
            <div key={product.id} className="min-w-0 border border-neutral-200 bg-white p-4 space-y-3">
              <div className="flex gap-3 min-w-0">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-16 w-16 shrink-0 object-cover bg-[#f5f5f7]"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2 min-w-0">
                    <p className="truncate font-display text-sm font-bold text-[#111111]">
                      {product.name}
                    </p>
                    <button
                      type="button"
                      onClick={() => toggleProductEnabled(product.id)}
                      aria-label={active ? `Hide ${product.name}` : `Enable ${product.name}`}
                      className={`shrink-0 border px-2 py-0.5 text-[10px] font-semibold cursor-pointer ${
                        active
                          ? 'border-emerald-200 bg-emerald-50 text-[#047857]'
                          : 'border-neutral-300 bg-neutral-100 text-neutral-600'
                      }`}
                    >
                      {active ? 'Active' : 'Hidden'}
                    </button>
                  </div>
                  <p className="text-xs text-neutral-500">
                    {product.category} · Stock: {product.stock}
                  </p>
                  <p className="mt-1 break-words text-xs font-medium text-[#111111] tabular-nums">
                    {product.variants.map((v) => `${v.label} ₹${v.price.toLocaleString('en-IN')}`).join(' · ')}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-neutral-100">
                <button
                  type="button"
                  onClick={() => openEdit(product)}
                  className="min-h-[38px] border border-neutral-300 bg-white text-xs font-semibold text-[#111111] cursor-pointer"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(product)}
                  className="min-h-[38px] border border-[#b91c1c]/40 bg-white text-xs font-semibold text-[#b91c1c] cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="border border-neutral-200 bg-white p-12 text-center text-sm text-neutral-500">
          No products matched your current filter.
        </div>
      )}

      {/* Add / Edit Product Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto p-3 sm:p-4" role="dialog" aria-modal="true" aria-labelledby="prod-modal-title">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="fixed inset-0 bg-black/50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              className="relative z-10 my-auto max-h-[92dvh] w-full max-w-2xl overflow-y-auto overscroll-contain bg-white shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-neutral-200 bg-white px-5 py-4 sm:px-6">
                <h2 id="prod-modal-title" className="font-display text-lg font-bold text-[#111111]">
                  {editing ? 'Edit Product' : 'Add New Product'}
                </h2>
                <button
                  type="button"
                  aria-label="Close modal"
                  onClick={() => setModalOpen(false)}
                  className="flex h-9 w-9 items-center justify-center text-neutral-500 hover:bg-neutral-100 hover:text-[#111111] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-5 p-5 sm:p-6">
                {/* Live Image Preview + Upload / Preset Picker */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <img
                    src={image}
                    alt="Product preview"
                    className="h-28 w-28 shrink-0 object-cover border border-neutral-200 bg-[#f5f5f7]"
                  />
                  <div className="flex-1 space-y-2.5 min-w-0">
                    <label htmlFor="pm-file" className="block text-xs font-semibold text-neutral-700">
                      Product Image (Upload or choose studio preset)
                    </label>
                    <input
                      id="pm-file"
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="block w-full text-xs text-neutral-600 file:mr-3 file:border file:border-neutral-300 file:bg-[#f5f5f7] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#111111]"
                    />
                    <div className="flex flex-wrap gap-1.5">
                      {IMAGE_PRESETS.map((preset) => (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => setImage(preset.url)}
                          className={`border px-2 py-1 text-[10.5px] font-medium cursor-pointer ${
                            image === preset.url
                              ? 'border-[#111111] bg-[#111111] text-white'
                              : 'border-neutral-200 bg-white text-neutral-600 hover:border-[#111111]'
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="pm-name" className="block text-xs font-semibold text-neutral-700">
                      Product Name *
                    </label>
                    <input
                      id="pm-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1 w-full border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-[#111111]"
                    />
                  </div>
                  <div>
                    <label htmlFor="pm-cat" className="block text-xs font-semibold text-neutral-700">
                      Category
                    </label>
                    <select
                      id="pm-cat"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="mt-1 w-full border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#111111]"
                    >
                      {PORTAL_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="pm-brand" className="block text-xs font-semibold text-neutral-700">
                      Brand
                    </label>
                    <input
                      id="pm-brand"
                      type="text"
                      value={brand}
                      onChange={(e) => setBrand(e.target.value)}
                      className="mt-1 w-full border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-[#111111]"
                    />
                  </div>
                  <div>
                    <label htmlFor="pm-stock" className="block text-xs font-semibold text-neutral-700">
                      Stock Quantity
                    </label>
                    <input
                      id="pm-stock"
                      type="number"
                      min={0}
                      value={stock}
                      onChange={(e) => setStock(e.target.value)}
                      className="mt-1 w-full border border-neutral-300 px-3 py-2 font-mono text-sm outline-none focus:border-[#111111]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="pm-tagline" className="block text-xs font-semibold text-neutral-700">
                    Short Tagline
                  </label>
                  <input
                    id="pm-tagline"
                    type="text"
                    value={tagline}
                    onChange={(e) => setTagline(e.target.value)}
                    placeholder="Concise 1-line highlight shown on product cards"
                    className="mt-1 w-full border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-[#111111]"
                  />
                </div>

                <div>
                  <label htmlFor="pm-desc" className="block text-xs font-semibold text-neutral-700">
                    Description
                  </label>
                  <textarea
                    id="pm-desc"
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="mt-1 w-full border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-[#111111]"
                  />
                </div>

                {/* Variants / Weight Options (fixes "Add Quantity" wording & missing labels!) */}
                <div className="space-y-2.5 border-t border-neutral-200 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-neutral-600">
                      Weight / Variant Options
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setVariants((prev) => [...prev, { label: '', price: 0, compareAt: undefined, sku: '' }])
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1d4ed8] hover:underline cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" /> Add Variant Option
                    </button>
                  </div>

                  <div className="grid grid-cols-[1fr_84px_84px_32px] gap-2 text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                    <span>Option Label</span>
                    <span>Price (₹)</span>
                    <span>MRP (₹)</span>
                    <span />
                  </div>
                  {variants.map((variant, idx) => (
                    <div key={idx} className="grid grid-cols-[1fr_84px_84px_32px] gap-2 items-center">
                      <input
                        type="text"
                        aria-label={`Variant ${idx + 1} label`}
                        placeholder="e.g. 500g / UK 9"
                        required
                        value={variant.label}
                        onChange={(e) =>
                          setVariants((prev) =>
                            prev.map((v, i) => (i === idx ? { ...v, label: e.target.value } : v)),
                          )
                        }
                        className="min-w-0 border border-neutral-300 px-2.5 py-2 text-xs outline-none focus:border-[#111111]"
                      />
                      <input
                        type="number"
                        min={1}
                        required
                        aria-label={`Variant ${idx + 1} price`}
                        placeholder="₹ Price"
                        value={variant.price || ''}
                        onChange={(e) =>
                          setVariants((prev) =>
                            prev.map((v, i) => (i === idx ? { ...v, price: Number(e.target.value) } : v)),
                          )
                        }
                        className="border border-neutral-300 px-2.5 py-2 font-mono text-xs outline-none focus:border-[#111111]"
                      />
                      <input
                        type="number"
                        min={0}
                        aria-label={`Variant ${idx + 1} MRP`}
                        placeholder="₹ MRP"
                        value={variant.compareAt || ''}
                        onChange={(e) =>
                          setVariants((prev) =>
                            prev.map((v, i) =>
                              i === idx ? { ...v, compareAt: e.target.value ? Number(e.target.value) : undefined } : v,
                            ),
                          )
                        }
                        className="border border-neutral-300 px-2.5 py-2 font-mono text-xs outline-none focus:border-[#111111]"
                      />
                      {variants.length > 1 ? (
                        <button
                          type="button"
                          aria-label={`Remove variant ${idx + 1}`}
                          onClick={() => setVariants((prev) => prev.filter((_, i) => i !== idx))}
                          className="flex h-8 w-8 items-center justify-center text-neutral-400 hover:text-[#b91c1c] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      ) : (
                        <span className="w-8" />
                      )}
                    </div>
                  ))}
                </div>

                <label className="flex items-center gap-2.5 text-sm font-medium text-[#111111] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={enabled}
                    onChange={(e) => setEnabled(e.target.checked)}
                    className="h-4 w-4 accent-[#111111]"
                  />
                  Product visible on storefront
                </label>

                <div className="flex justify-end gap-3 border-t border-neutral-200 pt-4">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="min-h-[42px] border border-neutral-300 px-5 text-xs font-semibold text-[#111111] hover:border-[#111111] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="min-h-[42px] bg-[#111111] px-6 text-xs font-semibold text-white hover:bg-neutral-800 cursor-pointer"
                  >
                    Save Product
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Accessible Delete Confirmation Modal */}
      <AnimatePresence>
        {confirmDelete && (
          <div className="fixed inset-0 z-[105] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="del-title">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setConfirmDelete(null)}
              className="fixed inset-0 bg-black/50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 w-full max-w-sm bg-white p-6 shadow-2xl"
            >
              <h3 id="del-title" className="font-display text-lg font-bold text-[#111111]">
                Delete Product?
              </h3>
              <p className="mt-2 text-sm text-neutral-600">
                &ldquo;{confirmDelete.name}&rdquo; will be removed from your catalog, carts, and
                wishlists immediately.
              </p>
              <div className="mt-6 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setConfirmDelete(null)}
                  className="min-h-[40px] border border-neutral-300 px-4 text-xs font-semibold text-[#111111] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    deleteProduct(confirmDelete.id);
                    setConfirmDelete(null);
                  }}
                  className="min-h-[40px] bg-[#b91c1c] px-4 text-xs font-semibold text-white hover:bg-[#991b1b] cursor-pointer"
                >
                  Delete Product
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
