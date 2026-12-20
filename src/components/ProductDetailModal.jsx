import { useState, useEffect } from 'react';
import {
  X,
  Star,
  Check,
  ShoppingCart,
  Zap,
  MapPin,
  ShieldCheck,
  RotateCcw,
  Leaf,
  Minus,
  Plus,
} from 'lucide-react';
import { ProductStudioVisual } from './BrandMark';

export default function ProductDetailModal({
  product,
  pincode,
  onClose,
  onAddToCart,
  onBuyNow,
}) {
  const [selectedWeight, setSelectedWeight] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedWeight(product.weights[0]);
      setQuantity(1);
      setJustAdded(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product || !selectedWeight) return null;

  const discountPct = selectedWeight.mrp
    ? Math.round(((selectedWeight.mrp - selectedWeight.price) / selectedWeight.mrp) * 100)
    : 0;
  const lineTotal = selectedWeight.price * quantity;

  const buildPayload = () => ({
    id: product.id,
    name: product.name,
    weight: selectedWeight.label,
    unitPrice: selectedWeight.price,
    mrp: selectedWeight.mrp || selectedWeight.price,
    deliveryEta: product.deliveryEta,
    quantity,
  });

  const handleAdd = () => {
    onAddToCart(buildPayload());
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  const handleBuy = () => {
    onBuyNow(buildPayload());
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
    >
      <div
        className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#142024] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-5 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="sticky top-0 float-right z-10 p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 clear-both lg:clear-none">
          {/* Left: Studio Image + Trust Badges */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-[#F1F4F2] dark:bg-[#1A2A2F] border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 min-h-[260px] flex flex-col items-center justify-center relative">
              <span className="self-start px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wide bg-[#0F292E] text-emerald-300 mb-2">
                {product.badge}
              </span>
              <ProductStudioVisual
                productId={product.id}
                selectedWeight={selectedWeight.label}
              />
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-slate-50 dark:bg-[#0C1214] border border-slate-200/70 dark:border-slate-800 p-2.5">
                <Leaf className="w-4 h-4 mx-auto text-[#059669] dark:text-emerald-400 mb-1" />
                <span className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                  Plant-Based
                </span>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-[#0C1214] border border-slate-200/70 dark:border-slate-800 p-2.5">
                <ShieldCheck className="w-4 h-4 mx-auto text-[#059669] dark:text-emerald-400 mb-1" />
                <span className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                  FSSAI Verified
                </span>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-[#0C1214] border border-slate-200/70 dark:border-slate-800 p-2.5">
                <RotateCcw className="w-4 h-4 mx-auto text-[#059669] dark:text-emerald-400 mb-1" />
                <span className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                  7-Day Return
                </span>
              </div>
            </div>
          </div>

          {/* Center: Title, Ratings, Pack Size, Specs */}
          <div className="lg:col-span-5 space-y-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#059669] dark:text-emerald-400">
                {product.category}
              </span>
              <h2
                id="pdp-title"
                className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1"
              >
                {product.name}
              </h2>

              <div className="flex items-center gap-2.5 mt-2">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#059669] text-white text-xs font-bold tabular-nums">
                  {product.rating.toFixed(1)}
                  <Star className="w-3 h-3 fill-white" />
                </span>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {product.reviewCount} verified ratings
                </span>
              </div>
            </div>

            <div className="border-y border-slate-200 dark:border-slate-800 py-3">
              <div className="flex items-baseline gap-2.5">
                <span className="text-2xl sm:text-3xl font-extrabold tabular-nums text-slate-900 dark:text-white">
                  ₹{selectedWeight.price}
                </span>
                {selectedWeight.mrp && (
                  <span className="text-sm text-slate-400 line-through tabular-nums">
                    ₹{selectedWeight.mrp}
                  </span>
                )}
                {discountPct > 0 && (
                  <span className="text-sm font-bold text-[#059669] dark:text-emerald-400">
                    {discountPct}% off
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Inclusive of all taxes
              </p>
            </div>

            {product.weights.length > 1 && (
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  Pack Size
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.weights.map((w) => {
                    const active = selectedWeight.id === w.id;
                    return (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => setSelectedWeight(w)}
                        className={`px-3.5 py-2 rounded-xl border text-left transition-all ${
                          active
                            ? 'border-[#059669] bg-emerald-50 text-[#047857] dark:bg-emerald-950/60 dark:text-emerald-300 font-bold'
                            : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-400'
                        }`}
                      >
                        <span className="block text-sm">{w.label}</span>
                        <span className="block text-xs opacity-80 tabular-nums">₹{w.price}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {product.description}
            </p>

            <ul className="space-y-1.5">
              {product.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                >
                  <Check className="w-4 h-4 text-[#059669] dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {product.specs && (
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                <div className="bg-slate-50 dark:bg-[#0C1214] px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                  Specifications
                </div>
                <dl className="divide-y divide-slate-200/70 dark:divide-slate-800 text-xs">
                  {product.specs.map((spec) => (
                    <div key={spec.label} className="grid grid-cols-2 px-3.5 py-2 gap-2">
                      <dt className="text-slate-500 dark:text-slate-400">{spec.label}</dt>
                      <dd className="font-semibold text-slate-800 dark:text-slate-200">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>

          {/* Right: Buy Box */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-[#0C1214] p-4 sm:p-5 space-y-4">
              <div>
                <span className="text-2xl font-extrabold tabular-nums text-slate-900 dark:text-white">
                  ₹{lineTotal}
                </span>
                <p className="text-xs font-semibold text-[#059669] dark:text-emerald-400 mt-1">
                  In Stock · Ready to Dispatch
                </p>
              </div>

              <div className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                <div>
                  <span className="block">
                    Deliver to <strong className="text-slate-900 dark:text-white">{pincode}</strong>
                  </span>
                  <span className="block font-semibold text-slate-900 dark:text-white mt-0.5">
                    Expected by {product.deliveryEta}
                  </span>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                  Quantity
                </span>
                <div className="inline-flex items-center border border-slate-300 dark:border-slate-700 rounded-xl bg-white dark:bg-[#142024] p-0.5">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-9 text-center text-sm font-bold tabular-nums text-slate-900 dark:text-white">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="w-full bg-[#059669] hover:bg-[#047857] text-white font-semibold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-sm transition-colors"
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      Added to Cart
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-4 h-4" />
                      Add to Cart
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleBuy}
                  className="w-full bg-[#F59E0B] hover:bg-[#D97706] text-slate-950 font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-sm transition-colors"
                >
                  <Zap className="w-4 h-4 fill-slate-950" />
                  Buy Now
                </button>
              </div>

              <p className="text-[11px] text-slate-500 dark:text-slate-400 text-center">
                Sold directly by Ready to Scale · Bengaluru
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
