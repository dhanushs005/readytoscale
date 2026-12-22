import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { PORTAL_CATEGORIES } from '../../data/products';

const TRENDING_TERMS = ['Natural Dish Wash', 'Sneaker', 'Serum', 'Coffee', 'Speaker', 'Tumbler'];

export function SearchOverlay() {
  const { isSearchOpen, setSearchOpen, products, navigate } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    if (isSearchOpen) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSearchOpen, setSearchOpen]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q),
    );
  }, [products, query]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    setSearchOpen(false);
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-[95] flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Search store"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 bg-black/45"
          />

          <motion.div
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[92dvh] w-full overflow-y-auto overscroll-contain border-b border-neutral-200 bg-white shadow-xl"
          >
            <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 lg:px-10">
              <form onSubmit={submitSearch} className="flex items-center gap-3 border-b-2 border-[#111111] pb-3">
                <Search className="h-5 w-5 text-neutral-500 shrink-0" />
                <input
                  ref={inputRef}
                  id="header-search-input"
                  name="q"
                  type="search"
                  autoComplete="off"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products, categories, or collections…"
                  className="flex-1 bg-transparent text-base sm:text-lg text-[#111111] placeholder-neutral-400 outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search query"
                    className="text-neutral-500 hover:text-[#111111] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="ml-2 text-xs font-semibold uppercase tracking-wider text-neutral-600 hover:text-[#111111] cursor-pointer"
                >
                  Close
                </button>
              </form>

              {/* Trending Terms */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-500 mr-1">
                  Popular:
                </span>
                {TRENDING_TERMS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="rounded-full border border-neutral-200 bg-[#f5f5f7] px-3 py-1 text-xs font-medium text-neutral-700 transition hover:border-[#111111] hover:text-[#111111] cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>

              {/* Instant Product Suggestions */}
              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-500">
                    {query.trim() ? `Results (${matches.length})` : 'Suggested Products'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      navigate(query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : '/shop');
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#111111] hover:underline underline-offset-4 cursor-pointer"
                  >
                    View all
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                {matches.length === 0 ? (
                  <div className="py-10 text-center">
                    <p className="text-sm font-medium text-neutral-700">
                      No products matched &ldquo;{query}&rdquo;.
                    </p>
                    <div className="mt-3 flex flex-wrap justify-center gap-2">
                      {PORTAL_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => {
                            setSearchOpen(false);
                            navigate(`/shop?category=${encodeURIComponent(cat)}`);
                          }}
                          className="text-xs font-medium text-[#1d4ed8] hover:underline cursor-pointer"
                        >
                          Browse {cat}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                    {matches.slice(0, 4).map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          navigate(`/product/${product.id}`);
                        }}
                        className="group text-left cursor-pointer"
                      >
                        <div className="aspect-square overflow-hidden bg-[#f5f5f7]">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <p className="mt-2 text-[11px] text-neutral-500">{product.category}</p>
                        <p className="text-[13.5px] font-semibold text-[#111111] group-hover:underline underline-offset-2 truncate">
                          {product.name}
                        </p>
                        <p className="text-[13px] font-medium text-neutral-700 tabular-nums">
                          ₹{product.variants[0].price.toLocaleString('en-IN')}
                        </p>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
