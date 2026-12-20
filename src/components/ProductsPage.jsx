import { useState, useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Heart,
  ShoppingCart,
  Zap,
  SlidersHorizontal,
  Check,
  Sparkles,
  Truck,
  ShieldCheck,
  Leaf,
  RotateCcw,
} from 'lucide-react';
import { PRODUCTS, CATEGORIES, PROMO_SLIDES } from '../data/storeData';
import { ProductStudioVisual } from './BrandMark';

const PRICE_FILTERS = [
  { id: 'all', label: 'All Prices' },
  { id: 'under-100', label: 'Under ₹100' },
  { id: '100-200', label: '₹100 – ₹200' },
  { id: 'over-200', label: 'Over ₹200' },
];

function MarketplaceProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onOpenDetail,
  onAddToCart,
  onBuyNow,
}) {
  const [selectedWeight, setSelectedWeight] = useState(product.weights[0]);
  const [justAdded, setJustAdded] = useState(false);

  const discountPct = selectedWeight.mrp
    ? Math.round(((selectedWeight.mrp - selectedWeight.price) / selectedWeight.mrp) * 100)
    : 0;

  const buildPayload = () => ({
    id: product.id,
    name: product.name,
    weight: selectedWeight.label,
    unitPrice: selectedWeight.price,
    mrp: selectedWeight.mrp || selectedWeight.price,
    deliveryEta: product.deliveryEta,
    quantity: 1,
  });

  const handleAdd = (e) => {
    e.stopPropagation();
    onAddToCart(buildPayload());
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1300);
  };

  const handleBuy = (e) => {
    e.stopPropagation();
    onBuyNow(buildPayload());
  };

  return (
    <article className="bg-white dark:bg-[#142024] border border-slate-200/90 dark:border-slate-800 rounded-xl overflow-hidden flex flex-col hover:shadow-md hover:border-[#059669]/60 transition-all group">
      {/* Top Visual Container */}
      <div
        onClick={() => onOpenDetail(product)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onOpenDetail(product)}
        aria-label={`View details for ${product.name}`}
        className="relative bg-[#F1F4F2] dark:bg-[#1A2A2F] p-5 h-52 flex items-center justify-center cursor-pointer"
      >
        <span className="absolute top-3 left-3 px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wide bg-[#0F292E] text-emerald-300">
          {product.badge}
        </span>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={
            isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`
          }
          className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-white/95 dark:bg-slate-900/85 text-slate-400 hover:text-rose-500 border border-slate-200 dark:border-slate-700 transition-colors"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>

        <div className="w-full h-full flex items-center justify-center group-hover:scale-[1.03] transition-transform duration-200">
          <ProductStudioVisual productId={product.id} selectedWeight={selectedWeight.label} />
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {product.category}
            </span>
            <div className="flex items-center gap-1.5">
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[#059669] text-white text-[11px] font-bold tabular-nums">
                {product.rating.toFixed(1)}
                <Star className="w-2.5 h-2.5 fill-white" />
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                ({product.reviewCount})
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenDetail(product)}
            className="text-left font-bold text-sm sm:text-[15px] text-slate-900 dark:text-slate-100 hover:text-[#059669] dark:hover:text-emerald-400 line-clamp-2 leading-snug transition-colors"
          >
            {product.name}
          </button>

          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
            {product.tagline}
          </p>

          {/* Weight / Pack Variants */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {product.weights.map((w) => {
              const active = selectedWeight.id === w.id;
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => setSelectedWeight(w)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors ${
                    active
                      ? 'border-[#059669] bg-emerald-50 text-[#047857] dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-slate-300'
                  }`}
                >
                  {w.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Price + Delivery + Marketplace Action Buttons */}
        <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-extrabold tabular-nums text-slate-900 dark:text-white">
                ₹{selectedWeight.price}
              </span>
              {selectedWeight.mrp && (
                <span className="text-xs text-slate-400 line-through tabular-nums">
                  ₹{selectedWeight.mrp}
                </span>
              )}
              {discountPct > 0 && (
                <span className="text-xs font-bold text-[#059669] dark:text-emerald-400">
                  {discountPct}% off
                </span>
              )}
            </div>
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-1">
              <Truck className="w-3 h-3 text-[#059669] dark:text-emerald-400 shrink-0" />
              <span>
                Get it by <strong className="text-slate-700 dark:text-slate-200">{product.deliveryEta}</strong>
              </span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleAdd}
              className="bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold py-2.5 px-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-colors"
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Added
                </>
              ) : (
                <>
                  <ShoppingCart className="w-3.5 h-3.5" />
                  Add to Cart
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleBuy}
              className="bg-[#F59E0B] hover:bg-[#D97706] text-slate-950 text-xs font-bold py-2.5 px-2.5 rounded-lg flex items-center justify-center gap-1 transition-colors"
            >
              <Zap className="w-3.5 h-3.5 fill-slate-950" />
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ProductsPage({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onClearSearch,
  wishlist,
  onToggleWishlist,
  onOpenDetail,
  onAddToCart,
  onBuyNow,
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [priceFilter, setPriceFilter] = useState('all');
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('featured');

  const activeSlide = PROMO_SLIDES[slideIdx];

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (activeCategory !== 'All' && product.category !== activeCategory) {
        return false;
      }

      if (query) {
        const hay = `${product.name} ${product.category} ${product.tagline} ${product.description}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }

      const basePrice = product.weights[0].price;
      if (priceFilter === 'under-100' && basePrice >= 100) return false;
      if (priceFilter === '100-200' && (basePrice < 100 || basePrice > 200)) return false;
      if (priceFilter === 'over-200' && basePrice <= 200) return false;

      if (minRating > 0 && product.rating < minRating) return false;

      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.weights[0].price - b.weights[0].price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.weights[0].price - a.weights[0].price);
    }
    if (sortBy === 'rating') {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [activeCategory, searchQuery, priceFilter, minRating, sortBy]);

  const hasActiveFilters =
    activeCategory !== 'All' || priceFilter !== 'all' || minRating > 0 || searchQuery.trim() !== '';

  const resetAllFilters = () => {
    onSelectCategory('All');
    setPriceFilter('all');
    setMinRating(0);
    onClearSearch();
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-5">
      {/* 1. Deal Carousel */}
      <section className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#0F292E] via-[#153940] to-[#0E4A3E] text-white border border-slate-700/50 shadow-sm">
        <div className="px-5 sm:px-10 py-6 sm:py-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-extrabold uppercase tracking-wider bg-[#F59E0B] text-slate-950 mb-3">
              <Sparkles className="w-3 h-3" />
              {activeSlide.tag}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
              {activeSlide.title}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-200 leading-relaxed">
              {activeSlide.subtitle}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const targetProduct = PRODUCTS.find((p) => p.id === activeSlide.productId);
                  if (targetProduct) onOpenDetail(targetProduct);
                }}
                className="px-4 py-2 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-slate-950 text-xs sm:text-sm font-bold transition-colors"
              >
                {activeSlide.cta}
              </button>
              <button
                type="button"
                onClick={() => onSelectCategory(activeSlide.targetCategory)}
                className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                Browse {activeSlide.targetCategory}
              </button>
            </div>
          </div>

          <div className="hidden md:flex items-center justify-center w-56 h-40 bg-white/10 border border-white/15 rounded-2xl p-3 backdrop-blur-sm">
            <ProductStudioVisual productId={activeSlide.productId} />
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSlideIdx((i) => (i - 1 + PROMO_SLIDES.length) % PROMO_SLIDES.length)}
          aria-label="Previous offer"
          className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 items-center justify-center text-white transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => setSlideIdx((i) => (i + 1) % PROMO_SLIDES.length)}
          aria-label="Next offer"
          className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 items-center justify-center text-white transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <div className="flex items-center justify-center gap-1.5 pb-3">
          {PROMO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setSlideIdx(idx)}
              aria-label={`Show slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === slideIdx ? 'w-6 bg-[#F59E0B]' : 'w-1.5 bg-white/40 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. Marketplace Trust Bar */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
        <div className="bg-white dark:bg-[#142024] border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 flex items-center gap-2.5">
          <Truck className="w-4 h-4 text-[#059669] dark:text-emerald-400 shrink-0" />
          <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
            Free Delivery ₹200+
          </span>
        </div>
        <div className="bg-white dark:bg-[#142024] border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 flex items-center gap-2.5">
          <Leaf className="w-4 h-4 text-[#059669] dark:text-emerald-400 shrink-0" />
          <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
            100% Plant-Based Actives
          </span>
        </div>
        <div className="bg-white dark:bg-[#142024] border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 flex items-center gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#059669] dark:text-emerald-400 shrink-0" />
          <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
            FSSAI &amp; Tax Verified
          </span>
        </div>
        <div className="bg-white dark:bg-[#142024] border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 flex items-center gap-2.5">
          <RotateCcw className="w-4 h-4 text-[#059669] dark:text-emerald-400 shrink-0" />
          <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
            7-Day Easy Replacement
          </span>
        </div>
      </section>

      {/* 3. Main Marketplace Sidebar Filters + Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <aside className="hidden lg:block lg:col-span-3 bg-white dark:bg-[#142024] border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-5 sticky top-32">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-2 font-bold text-sm text-slate-900 dark:text-white">
              <SlidersHorizontal className="w-4 h-4 text-[#059669]" />
              Filters
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="text-xs font-bold text-[#059669] dark:text-emerald-400 hover:underline"
              >
                Clear All
              </button>
            )}
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Category
            </h3>
            <div className="space-y-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onSelectCategory(cat)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-sm transition-colors ${
                    activeCategory === cat
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 text-[#047857] dark:text-emerald-300 font-bold'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Price
            </h3>
            <div className="space-y-1">
              {PRICE_FILTERS.map((pf) => (
                <button
                  key={pf.id}
                  type="button"
                  onClick={() => setPriceFilter(pf.id)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-sm transition-colors ${
                    priceFilter === pf.id
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 text-[#047857] dark:text-emerald-300 font-bold'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {pf.label}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Customer Rating
            </h3>
            <div className="space-y-1">
              {[
                { val: 0, label: 'All Ratings' },
                { val: 4.7, label: '4.7★ & above' },
                { val: 4.5, label: '4.5★ & above' },
              ].map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => setMinRating(opt.val)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-sm transition-colors ${
                    minRating === opt.val
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 text-[#047857] dark:text-emerald-300 font-bold'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Catalog Column */}
        <div className="lg:col-span-9 space-y-4">
          <div className="bg-white dark:bg-[#142024] border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Showing <strong className="text-slate-900 dark:text-white">{filteredProducts.length}</strong>{' '}
              {filteredProducts.length === 1 ? 'product' : 'products'}
              {activeCategory !== 'All' && (
                <span>
                  {' '}
                  in <strong className="text-slate-900 dark:text-white">{activeCategory}</strong>
                </span>
              )}
              {searchQuery.trim() && (
                <span>
                  {' '}
                  for “<strong className="text-slate-900 dark:text-white">{searchQuery.trim()}</strong>”
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <select
                aria-label="Filter by price"
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
                className="lg:hidden px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0C1214] text-xs font-semibold text-slate-800 dark:text-slate-200"
              >
                {PRICE_FILTERS.map((pf) => (
                  <option key={pf.id} value={pf.id}>
                    {pf.label}
                  </option>
                ))}
              </select>

              <label htmlFor="sort-select" className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Sort:
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0C1214] text-xs font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-[#059669]"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Customer Rating</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-white dark:bg-[#142024] border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center">
              <p className="text-base font-bold text-slate-900 dark:text-white">
                No matching products found
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 mb-4">
                Try clearing a filter or searching for dish wash, refill, or bundle.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="px-4 py-2 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredProducts.map((product) => (
                <MarketplaceProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlist.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onOpenDetail={onOpenDetail}
                  onAddToCart={onAddToCart}
                  onBuyNow={onBuyNow}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
