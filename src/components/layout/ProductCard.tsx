import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import type { Product } from '../../types';
import { useStore } from '../../context/StoreContext';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

/**
 * Flagship commercial product card synthesizing Nike / Zara / Adidas / Allbirds UX patterns:
 * - Sharp minimal photography frame with subtle hover zoom
 * - Single top-left retail tag (NEW / BESTSELLER / -% OFF)
 * - Top-right accessible wishlist heart
 * - Hover quick-add variant strip anchored inside image bottom edge (desktop)
 * - Tight, scannable 4-line typography block with tabular pricing
 */
export function ProductCard({ product, compact = false }: ProductCardProps) {
  const { navigate, isWishlisted, toggleWishlist, addToCart, setQuickViewProductId } = useStore();
  const [selectedVariant, setSelectedVariant] = useState(0);

  const wishlisted = isWishlisted(product.id);
  const variant = product.variants[selectedVariant] ?? product.variants[0];
  const discount = variant.compareAt
    ? Math.round(((variant.compareAt - variant.price) / variant.compareAt) * 100)
    : 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full flex-col"
    >
      {/* Image Well */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#f5f5f7]">
        <button
          type="button"
          onClick={() => navigate(`/product/${product.id}`)}
          aria-label={`View ${product.name}`}
          className="block h-full w-full cursor-pointer"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </button>

        {/* Top-left single clean retail tag (constrained right so it never overlaps wishlist heart!) */}
        {(product.badge || discount > 0) && (
          <div className="pointer-events-none absolute top-2.5 left-2.5 right-12 flex flex-col items-start gap-1">
            {product.isLiveAdded ? (
              <span className="max-w-full truncate bg-[#047857] px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.06em] text-white">
                Synced
              </span>
            ) : product.badge ? (
              <span className="max-w-full truncate bg-white/95 px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.05em] text-[#111111]">
                {product.badge}
              </span>
            ) : null}
            {discount >= 15 && !product.isLiveAdded && (
              <span className="bg-[#b91c1c] px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.05em] text-white">
                -{discount}%
              </span>
            )}
          </div>
        )}

        {/* Top-right wishlist button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={wishlisted}
          className="absolute top-2.5 right-2.5 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white/95 text-[#111111] shadow-sm transition hover:scale-105 cursor-pointer"
        >
          <Heart className={`h-4 w-4 ${wishlisted ? 'fill-[#111111] text-[#111111]' : ''}`} />
        </button>

        {/* Desktop hover quick-add bar (Zara / Adidas / ASOS pattern) */}
        {!compact && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden translate-y-2 flex-col gap-1.5 bg-white/95 p-2.5 opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 md:flex">
            <div className="flex flex-wrap gap-1">
              {product.variants.slice(0, 4).map((v, idx) => (
                <button
                  key={v.label}
                  type="button"
                  onClick={() => setSelectedVariant(idx)}
                  className={`flex-1 min-w-[46px] border px-1.5 py-1 text-[10.5px] font-medium transition cursor-pointer ${
                    idx === selectedVariant
                      ? 'border-[#111111] bg-[#111111] text-white'
                      : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-[1fr_auto] gap-1.5">
              <button
                type="button"
                onClick={() => addToCart(product.id, selectedVariant, 1, true)}
                className="flex items-center justify-center gap-1.5 bg-[#111111] px-3 py-2 text-[11.5px] font-semibold text-white transition hover:bg-neutral-800 cursor-pointer"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                Quick Add
              </button>
              <button
                type="button"
                onClick={() => setQuickViewProductId(product.id)}
                className="border border-neutral-300 bg-white px-2.5 py-2 text-[11px] font-semibold text-[#111111] transition hover:border-[#111111] cursor-pointer"
              >
                View
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Product Metadata (tight, crisp, balanced) */}
      <div className="flex flex-1 flex-col pt-3">
        <div className="flex items-center justify-between gap-2 text-[11.5px] text-neutral-500">
          <span className="truncate">{product.category}</span>
          <span className="inline-flex items-center gap-0.5 shrink-0 text-neutral-700 font-medium tabular-nums">
            <Star className="h-3 w-3 fill-[#111111] text-[#111111]" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => navigate(`/product/${product.id}`)}
          className="mt-1 text-left font-display text-[15px] font-semibold leading-snug text-[#111111] hover:underline underline-offset-4 cursor-pointer"
        >
          {product.name}
        </button>

        <p className="mt-0.5 text-[12.5px] text-neutral-500 line-clamp-1">
          {product.tagline}
        </p>

        <div className="mt-auto pt-2 flex flex-col gap-0.5 min-[400px]:flex-row min-[400px]:items-baseline min-[400px]:justify-between min-[400px]:gap-2">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 tabular-nums">
            <span className="text-[14px] sm:text-[14.5px] font-semibold text-[#111111]">
              ₹{variant.price.toLocaleString('en-IN')}
            </span>
            {variant.compareAt && (
              <span className="text-[11.5px] sm:text-[12.5px] text-neutral-400 line-through">
                ₹{variant.compareAt.toLocaleString('en-IN')}
              </span>
            )}
          </div>
          <span className="text-[11px] text-neutral-500 whitespace-nowrap">
            {product.variants.length} {product.variants.length === 1 ? 'option' : 'options'}
          </span>
        </div>

        {/* Mobile explicit Add button (40px tap target!) */}
        {!compact && (
          <button
            type="button"
            onClick={() => addToCart(product.id, 0, 1, true)}
            className="mt-3 flex min-h-[40px] w-full items-center justify-center gap-1.5 border border-[#111111] py-2 text-xs font-semibold text-[#111111] transition hover:bg-[#111111] hover:text-white md:hidden cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Add to Bag
          </button>
        )}
      </div>
    </motion.article>
  );
}
