import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Heart, ShoppingBag, Star, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export function QuickViewModal() {
  const {
    quickViewProductId,
    setQuickViewProductId,
    products,
    addToCart,
    isWishlisted,
    toggleWishlist,
    navigate,
  } = useStore();

  const product = products.find((p) => p.id === quickViewProductId) ?? null;
  const [variantIdx, setVariantIdx] = useState(0);

  useEffect(() => {
    setVariantIdx(0);
  }, [product?.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickViewProductId(null);
    };
    if (product) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, setQuickViewProductId]);

  const variant = product ? product.variants[variantIdx] ?? product.variants[0] : null;
  const wishlisted = product ? isWishlisted(product.id) : false;

  return (
    <AnimatePresence>
      {product && variant && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center overflow-y-auto p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quickview-heading"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuickViewProductId(null)}
            className="fixed inset-0 bg-black/50"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 my-auto grid max-h-[92dvh] w-full max-w-3xl overflow-y-auto overscroll-contain bg-white shadow-2xl sm:grid-cols-2"
          >
            <button
              type="button"
              aria-label="Close quick view"
              onClick={() => setQuickViewProductId(null)}
              className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#111111] shadow-sm hover:bg-neutral-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-[4/3] max-h-[260px] w-full bg-[#f5f5f7] sm:max-h-none sm:aspect-auto sm:h-full">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-5 sm:p-7">
              <div>
                <p className="pr-10 text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-500">
                  {product.brand} · {product.category}
                </p>
                <h2
                  id="quickview-heading"
                  className="mt-1.5 font-display text-2xl font-bold text-[#111111]"
                >
                  {product.name}
                </h2>
                <div className="mt-2 flex items-center gap-2 text-xs text-neutral-600">
                  <span className="inline-flex items-center gap-1 font-semibold text-[#111111]">
                    <Star className="h-3.5 w-3.5 fill-[#111111]" />
                    {product.rating.toFixed(1)}
                  </span>
                  <span>({product.reviews} reviews)</span>
                </div>

                <div className="mt-4 flex items-baseline gap-2.5 tabular-nums">
                  <span className="font-display text-2xl font-bold text-[#111111]">
                    ₹{variant.price.toLocaleString('en-IN')}
                  </span>
                  {variant.compareAt && (
                    <span className="text-sm text-neutral-400 line-through">
                      ₹{variant.compareAt.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                  {product.description}
                </p>

                <div className="mt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    Option
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.variants.map((v, idx) => (
                      <button
                        key={v.label}
                        type="button"
                        onClick={() => setVariantIdx(idx)}
                        className={`border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                          idx === variantIdx
                            ? 'border-[#111111] bg-[#111111] text-white'
                            : 'border-neutral-300 bg-white text-neutral-800 hover:border-[#111111]'
                        }`}
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>
                </div>

                <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#047857]">
                  <Check className="h-3.5 w-3.5" />
                  {product.stock < 15
                    ? `Only ${product.stock} left in stock`
                    : 'In stock · Ships within 24 hours'}
                </p>
              </div>

              <div className="mt-6 space-y-2.5">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(product.id, variantIdx, 1, true);
                      setQuickViewProductId(null);
                    }}
                    className="flex flex-1 items-center justify-center gap-2 bg-[#111111] px-5 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800 cursor-pointer"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Add to Bag
                  </button>
                  <button
                    type="button"
                    aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                    onClick={() => toggleWishlist(product.id)}
                    className="flex w-12 items-center justify-center border border-neutral-300 text-[#111111] hover:border-[#111111] cursor-pointer"
                  >
                    <Heart className={`h-4 w-4 ${wishlisted ? 'fill-[#111111]' : ''}`} />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const id = product.id;
                    setQuickViewProductId(null);
                    navigate(`/product/${id}`);
                  }}
                  className="flex w-full items-center justify-center gap-1.5 py-2 text-xs font-semibold text-[#111111] hover:underline underline-offset-4 cursor-pointer"
                >
                  View Full Product Details
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
