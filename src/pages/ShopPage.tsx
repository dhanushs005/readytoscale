import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PORTAL_CATEGORIES } from '../data/products';
import { ProductCard } from '../components/layout/ProductCard';

type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'rating';

export function ShopPage() {
  const { route, products, navigate } = useStore();

  const [category, setCategory] = useState<string>(route.query.get('category') || 'All');
  const [searchTerm, setSearchTerm] = useState<string>(route.query.get('q') || '');
  const [maxPrice, setMaxPrice] = useState<number>(Number(route.query.get('maxPrice')) || 5000);
  const [onlyEco, setOnlyEco] = useState<boolean>(route.query.get('filter') === 'eco');
  const [onlyNew, setOnlyNew] = useState<boolean>(route.query.get('filter') === 'new');
  const [onlyBest, setOnlyBest] = useState<boolean>(route.query.get('filter') === 'bestsellers');
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<SortOption>(
    route.query.get('filter') === 'bestsellers' ? 'rating' : 'featured',
  );
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync URL query params when navigating via Header mega-menu or Search
  useEffect(() => {
    setCategory(route.query.get('category') || 'All');
    setSearchTerm(route.query.get('q') || '');
    setMaxPrice(Number(route.query.get('maxPrice')) || 5000);
    const f = route.query.get('filter');
    setOnlyEco(f === 'eco');
    setOnlyNew(f === 'new');
    setOnlyBest(f === 'bestsellers');
  }, [route.query]);

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const list = products.filter((p) => {
      if (p.enabled === false) return false;
      const catOk = category === 'All' || p.category === category;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q);
      const priceOk = p.variants[0].price <= maxPrice;
      const ecoOk = !onlyEco || Boolean(p.ecoNote);
      const newOk = !onlyNew || Boolean(p.isNew || p.isLiveAdded);
      const bestOk = !onlyBest || Boolean(p.isBestSeller);
      const ratingOk = p.rating >= minRating;
      return catOk && qOk && priceOk && ecoOk && newOk && bestOk && ratingOk;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.variants[0].price - b.variants[0].price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.variants[0].price - a.variants[0].price);
    else if (sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'newest') sorted.sort((a, b) => Number(Boolean(b.isNew || b.isLiveAdded)) - Number(Boolean(a.isNew || a.isLiveAdded)));
    return sorted;
  }, [category, maxPrice, minRating, onlyBest, onlyEco, onlyNew, products, searchTerm, sortBy]);

  const resetAll = () => {
    setCategory('All');
    setSearchTerm('');
    setMaxPrice(5000);
    setOnlyEco(false);
    setOnlyNew(false);
    setOnlyBest(false);
    setMinRating(0);
    setSortBy('featured');
    navigate('/shop');
  };

  const activeFilterCount = [
    category !== 'All',
    searchTerm.trim() !== '',
    maxPrice < 5000,
    onlyEco,
    onlyNew,
    onlyBest,
    minRating > 0,
  ].filter(Boolean).length;

  const filterPanel = (
    <div className="space-y-7">
      {/* Categories */}
      <div>
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
          Category
        </h3>
        <ul className="mt-3 space-y-1">
          {PORTAL_CATEGORIES.map((cat) => {
            const count =
              cat === 'All'
                ? products.length
                : products.filter((p) => p.category === cat).length;
            const active = category === cat;
            return (
              <li key={cat}>
                <button
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`flex w-full items-center justify-between py-1.5 text-sm transition cursor-pointer ${
                    active
                      ? 'font-semibold text-[#111111] underline underline-offset-4'
                      : 'text-neutral-600 hover:text-[#111111]'
                  }`}
                >
                  <span>{cat === 'All' ? 'All Products' : cat}</span>
                  <span className="text-xs text-neutral-400 tabular-nums">{count}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Price Slider */}
      <div className="border-t border-neutral-200 pt-6">
        <div className="flex items-center justify-between">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
            Max Price
          </h3>
          <span className="font-mono text-xs font-semibold text-[#111111]">
            ₹{maxPrice.toLocaleString('en-IN')}
          </span>
        </div>
        <input
          type="range"
          min={100}
          max={5000}
          step={100}
          aria-label="Maximum price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="mt-3 w-full accent-[#111111] cursor-pointer"
        />
        <div className="mt-1 flex justify-between text-[11px] text-neutral-400 tabular-nums">
          <span>₹100</span>
          <span>₹5,000+</span>
        </div>
      </div>

      {/* Collections / Attributes */}
      <div className="border-t border-neutral-200 pt-6">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
          Highlights
        </h3>
        <div className="mt-3 space-y-2.5 text-sm text-neutral-700">
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={onlyNew}
              onChange={(e) => setOnlyNew(e.target.checked)}
              className="h-4 w-4 accent-[#111111]"
            />
            New Arrivals
          </label>
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={onlyBest}
              onChange={(e) => setOnlyBest(e.target.checked)}
              className="h-4 w-4 accent-[#111111]"
            />
            Best Sellers
          </label>
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={onlyEco}
              onChange={(e) => setOnlyEco(e.target.checked)}
              className="h-4 w-4 accent-[#111111]"
            />
            Eco &amp; Conscious
          </label>
        </div>
      </div>

      {/* Rating */}
      <div className="border-t border-neutral-200 pt-6">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
          Customer Rating
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {[0, 4.5, 4.8].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setMinRating(r)}
              className={`border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                minRating === r
                  ? 'border-[#111111] bg-[#111111] text-white'
                  : 'border-neutral-200 bg-white text-neutral-700 hover:border-[#111111]'
              }`}
            >
              {r === 0 ? 'Any' : `${r}★+`}
            </button>
          ))}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetAll}
          className="w-full border border-neutral-300 py-2.5 text-xs font-semibold text-[#111111] transition hover:border-[#111111] cursor-pointer"
        >
          Clear All Filters ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-neutral-500">
        <button type="button" onClick={() => navigate('/')} className="hover:text-[#111111] cursor-pointer">
          Home
        </button>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-medium text-[#111111]">
          {category === 'All' ? 'Shop All' : category}
        </span>
      </nav>

      {/* Header Row */}
      <div className="mt-4 flex flex-col gap-4 border-b border-neutral-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111111]">
            {searchTerm
              ? `Results for "${searchTerm}"`
              : onlyNew
                ? 'New Arrivals'
                : onlyBest
                  ? 'Best Sellers'
                  : onlyEco
                    ? 'Conscious & Eco Goods'
                    : category === 'All'
                      ? 'All Products'
                      : category}
          </h1>
          <p className="mt-1.5 text-sm text-neutral-500 tabular-nums">
            Showing {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="inline-flex min-h-[40px] items-center gap-2 border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-[#111111] lg:hidden cursor-pointer"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}
          </button>

          <label className="flex items-center gap-2 text-xs text-neutral-600">
            <span className="hidden sm:inline font-medium">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="min-h-[40px] border border-neutral-300 bg-white px-3 py-2 text-xs font-semibold text-[#111111] outline-none focus:border-[#111111] cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </label>
        </div>
      </div>

      {/* Active Filter Chips */}
      {activeFilterCount > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {category !== 'All' && (
            <button
              type="button"
              onClick={() => setCategory('All')}
              className="inline-flex items-center gap-1 rounded-full bg-[#f5f5f7] px-3 py-1 text-xs font-medium text-[#111111] cursor-pointer"
            >
              {category} <X className="h-3 w-3" />
            </button>
          )}
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm('')}
              className="inline-flex items-center gap-1 rounded-full bg-[#f5f5f7] px-3 py-1 text-xs font-medium text-[#111111] cursor-pointer"
            >
              &ldquo;{searchTerm}&rdquo; <X className="h-3 w-3" />
            </button>
          )}
          {maxPrice < 5000 && (
            <button
              type="button"
              onClick={() => setMaxPrice(5000)}
              className="inline-flex items-center gap-1 rounded-full bg-[#f5f5f7] px-3 py-1 text-xs font-medium text-[#111111] cursor-pointer"
            >
              Under ₹{maxPrice.toLocaleString('en-IN')} <X className="h-3 w-3" />
            </button>
          )}
          {onlyNew && (
            <button
              type="button"
              onClick={() => setOnlyNew(false)}
              className="inline-flex items-center gap-1 rounded-full bg-[#f5f5f7] px-3 py-1 text-xs font-medium text-[#111111] cursor-pointer"
            >
              New Arrivals <X className="h-3 w-3" />
            </button>
          )}
          {onlyBest && (
            <button
              type="button"
              onClick={() => setOnlyBest(false)}
              className="inline-flex items-center gap-1 rounded-full bg-[#f5f5f7] px-3 py-1 text-xs font-medium text-[#111111] cursor-pointer"
            >
              Best Sellers <X className="h-3 w-3" />
            </button>
          )}
          {onlyEco && (
            <button
              type="button"
              onClick={() => setOnlyEco(false)}
              className="inline-flex items-center gap-1 rounded-full bg-[#f5f5f7] px-3 py-1 text-xs font-medium text-[#111111] cursor-pointer"
            >
              Eco &amp; Conscious <X className="h-3 w-3" />
            </button>
          )}
          {minRating > 0 && (
            <button
              type="button"
              onClick={() => setMinRating(0)}
              className="inline-flex items-center gap-1 rounded-full bg-[#f5f5f7] px-3 py-1 text-xs font-medium text-[#111111] cursor-pointer"
            >
              {minRating}★+ <X className="h-3 w-3" />
            </button>
          )}
        </div>
      )}

      {/* Main Layout: Sidebar + Responsive Grid */}
      <div className="mt-8 grid gap-10 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block sticky top-24 self-start">{filterPanel}</aside>

        <div>
          {filtered.length === 0 ? (
            <div className="border border-neutral-200 bg-[#f5f5f7]/60 px-6 py-20 text-center">
              <h2 className="font-display text-xl font-bold text-[#111111]">
                No products match your filters
              </h2>
              <p className="mt-2 text-sm text-neutral-600">
                Try adjusting your price range, category, or search term.
              </p>
              <button
                type="button"
                onClick={resetAll}
                className="mt-6 bg-[#111111] px-6 py-3 text-sm font-semibold text-white cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 md:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-[95] flex justify-end lg:hidden" role="dialog" aria-modal="true" aria-label="Product filters">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="fixed inset-0 bg-black/45"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="relative z-10 flex h-[100dvh] w-[min(340px,88vw)] flex-col bg-white shadow-2xl overscroll-contain"
            >
              <div className="flex h-14 items-center justify-between border-b border-neutral-200 px-5">
                <span className="font-display text-sm font-bold text-[#111111]">Filters</span>
                <button
                  type="button"
                  aria-label="Close filters"
                  onClick={() => setMobileFilterOpen(false)}
                  className="text-neutral-600 hover:text-[#111111] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-5">{filterPanel}</div>
              <div className="border-t border-neutral-200 p-4">
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="w-full bg-[#111111] py-3 text-sm font-semibold text-white cursor-pointer"
                >
                  Show {filtered.length} Results
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
export default ShopPage;
