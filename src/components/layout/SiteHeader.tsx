import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  ChevronRight,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { PORTAL_CATEGORIES } from '../../data/products';
import { LogoMark } from '../brand/LogoMark';

export function SiteHeader() {
  const {
    route,
    navigate,
    cartCount,
    wishlist,
    user,
    setCartOpen,
    setSearchOpen,
    products,
  } = useStore();

  const [megaOpen, setMegaOpen] = useState<'shop' | 'collections' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(null);
    setMobileOpen(false);
  }, [route.path, route.productId]);

  const featuredMegaProduct = products.find((p) => p.id === 'cloudrunner-sneaker') ?? products[0];

  const isActive = (target: string) => route.path === target;

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b bg-white transition-colors ${
        scrolled ? 'border-neutral-200 shadow-[0_1px_12px_rgba(0,0,0,0.04)]' : 'border-neutral-200/80'
      }`}
      onMouseLeave={() => setMegaOpen(null)}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 xl:px-10">
        {/* Left: Mobile menu + Brand */}
        <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-sm text-[#111111] transition hover:bg-neutral-100 lg:hidden cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-2 sm:gap-2.5 text-left cursor-pointer shrink-0 min-w-0"
          >
            <LogoMark className="h-6 w-6 min-[360px]:h-7 min-[360px]:w-7 shrink-0" tone="dark" />
            <span className="font-display text-[13.5px] min-[360px]:text-[15px] font-bold tracking-[-0.02em] text-[#111111] whitespace-nowrap">
              Ready To Scale
            </span>
          </button>
        </div>

        {/* Center: Desktop Primary Navigation + Mega Menu triggers */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-1 shrink-0">
          <button
            type="button"
            onMouseEnter={() => setMegaOpen('shop')}
            onClick={() => navigate('/shop')}
            className={`inline-flex items-center gap-1 px-2.5 xl:px-3.5 py-2 text-[13px] xl:text-[13.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
              isActive('/shop') || megaOpen === 'shop'
                ? 'text-[#111111]'
                : 'text-neutral-600 hover:text-[#111111]'
            }`}
          >
            Shop
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                megaOpen === 'shop' ? 'rotate-180' : ''
              }`}
            />
          </button>

          <button
            type="button"
            onMouseEnter={() => setMegaOpen('collections')}
            onClick={() => navigate('/shop?sort=bestsellers')}
            className={`inline-flex items-center gap-1 px-2.5 xl:px-3.5 py-2 text-[13px] xl:text-[13.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
              megaOpen === 'collections' ? 'text-[#111111]' : 'text-neutral-600 hover:text-[#111111]'
            }`}
          >
            Collections
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                megaOpen === 'collections' ? 'rotate-180' : ''
              }`}
            />
          </button>

          {[
            { label: 'New Arrivals', to: '/shop?filter=new' },
            { label: 'Platform', to: '/platform' },
            { label: 'About', to: '/about' },
            { label: 'Contact', to: '/contact' },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onMouseEnter={() => setMegaOpen(null)}
              onClick={() => navigate(item.to)}
              className={`px-2.5 xl:px-3.5 py-2 text-[13px] xl:text-[13.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                isActive(item.to)
                  ? 'text-[#111111] underline underline-offset-8 decoration-2'
                  : 'text-neutral-600 hover:text-[#111111]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right: Search + Wishlist + Account + Cart */}
        <div className="flex items-center gap-0.5 sm:gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search products"
            className="hidden xl:inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-[#f5f5f7] px-3.5 py-1.5 text-[13px] text-neutral-500 transition hover:border-neutral-300 hover:text-neutral-800 cursor-pointer w-48 2xl:w-56"
          >
            <Search className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">Search products</span>
          </button>

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search products"
            className="inline-flex xl:hidden h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-sm text-[#111111] transition hover:bg-neutral-100 cursor-pointer"
          >
            <Search className="h-[18px] w-[18px] sm:h-[19px] sm:w-[19px]" />
          </button>

          <button
            type="button"
            onClick={() => navigate('/wishlist')}
            aria-label={`Wishlist (${wishlist.length} items)`}
            className="relative inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-sm text-[#111111] transition hover:bg-neutral-100 cursor-pointer"
          >
            <Heart className="h-[18px] w-[18px] sm:h-[19px] sm:w-[19px]" />
            {wishlist.length > 0 && (
              <span className="absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#111111] px-1 text-[9.5px] font-semibold text-white">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => navigate(user ? '/account' : '/login')}
            aria-label={user ? 'Account' : 'Sign in'}
            className="hidden sm:inline-flex h-10 items-center gap-1.5 rounded-sm px-2 text-[#111111] transition hover:bg-neutral-100 cursor-pointer"
          >
            <User className="h-[19px] w-[19px]" />
            {user && (
              <span className="hidden 2xl:inline text-[12.5px] font-medium max-w-[80px] truncate">
                {user.name.split(' ')[0]}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`Shopping bag (${cartCount} items)`}
            className="relative inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-sm text-[#111111] transition hover:bg-neutral-100 cursor-pointer"
          >
            <ShoppingBag className="h-[18px] w-[18px] sm:h-[19px] sm:w-[19px]" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#1d4ed8] px-1 text-[9.5px] font-semibold text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="hidden lg:block absolute left-0 right-0 border-t border-neutral-200 bg-white shadow-[0_24px_48px_rgba(0,0,0,0.08)]"
          >
            <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-8 px-10 py-8">
              {megaOpen === 'shop' ? (
                <>
                  <div className="col-span-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-500">
                      Shop by Category
                    </p>
                    <ul className="mt-4 space-y-2.5">
                      {PORTAL_CATEGORIES.map((cat) => (
                        <li key={cat}>
                          <button
                            type="button"
                            onClick={() =>
                              navigate(
                                cat === 'All'
                                  ? '/shop'
                                  : `/shop?category=${encodeURIComponent(cat)}`,
                              )
                            }
                            className="text-[14px] font-medium text-neutral-700 transition hover:text-[#111111] hover:underline underline-offset-4 cursor-pointer"
                          >
                            {cat === 'All' ? 'All Products' : cat}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="col-span-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-500">
                      Featured Edits
                    </p>
                    <ul className="mt-4 space-y-2.5 text-[14px] font-medium text-neutral-700">
                      <li>
                        <button
                          type="button"
                          onClick={() => navigate('/shop?filter=new')}
                          className="hover:text-[#111111] hover:underline underline-offset-4 cursor-pointer"
                        >
                          New Arrivals
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() => navigate('/shop?filter=bestsellers')}
                          className="hover:text-[#111111] hover:underline underline-offset-4 cursor-pointer"
                        >
                          Best Sellers
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() => navigate('/shop?filter=eco')}
                          className="hover:text-[#111111] hover:underline underline-offset-4 cursor-pointer"
                        >
                          Conscious &amp; Eco-Friendly
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() => navigate('/shop?maxPrice=1000')}
                          className="hover:text-[#111111] hover:underline underline-offset-4 cursor-pointer"
                        >
                          Under ₹1,000
                        </button>
                      </li>
                    </ul>
                  </div>

                  <div className="col-span-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-500">
                      Quick Services
                    </p>
                    <ul className="mt-4 space-y-2.5 text-[14px] font-medium text-neutral-700">
                      <li>
                        <button
                          type="button"
                          onClick={() => navigate('/account')}
                          className="hover:text-[#111111] hover:underline underline-offset-4 cursor-pointer"
                        >
                          Track Live Order
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() => navigate('/platform')}
                          className="hover:text-[#111111] hover:underline underline-offset-4 cursor-pointer"
                        >
                          Ready To Scale Commerce OS
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() => navigate('/contact')}
                          className="hover:text-[#111111] hover:underline underline-offset-4 cursor-pointer"
                        >
                          Contact Support
                        </button>
                      </li>
                    </ul>
                  </div>

                  {featuredMegaProduct && (
                    <button
                      type="button"
                      onClick={() => navigate(`/product/${featuredMegaProduct.id}`)}
                      className="col-span-3 group flex flex-col overflow-hidden bg-[#f5f5f7] text-left cursor-pointer"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-neutral-200">
                        <img
                          src={featuredMegaProduct.image}
                          alt={featuredMegaProduct.name}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4">
                        <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-neutral-500">
                          Spotlight
                        </p>
                        <p className="mt-1 font-display text-sm font-bold text-[#111111]">
                          {featuredMegaProduct.name}
                        </p>
                        <p className="mt-0.5 text-xs text-neutral-600">
                          Shop now · ₹{featuredMegaProduct.variants[0].price.toLocaleString('en-IN')}
                        </p>
                      </div>
                    </button>
                  )}
                </>
              ) : (
                <div className="col-span-12 grid grid-cols-4 gap-5">
                  {[
                    {
                      title: 'Everyday Essentials',
                      desc: 'Refillable home care & single-origin coffee.',
                      image: '/images/product-dishwash.jpg',
                      to: '/shop?category=Home%20Care',
                    },
                    {
                      title: 'Footwear & Motion',
                      desc: 'Lightweight engineered knit comfort.',
                      image: '/images/product-sneaker.jpg',
                      to: '/shop?category=Footwear',
                    },
                    {
                      title: 'Clean Skincare',
                      desc: 'Botanical formulas in UV-shielded glass.',
                      image: '/images/product-serum.jpg',
                      to: '/shop?category=Skincare',
                    },
                    {
                      title: 'Studio & Audio',
                      desc: 'Precision-machined objects for daily focus.',
                      image: '/images/product-speaker.jpg',
                      to: '/shop?category=Audio',
                    },
                  ].map((col) => (
                    <button
                      key={col.title}
                      type="button"
                      onClick={() => navigate(col.to)}
                      className="group text-left cursor-pointer"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-[#f5f5f7]">
                        <img
                          src={col.image}
                          alt={col.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <p className="mt-3 font-display text-sm font-bold text-[#111111] group-hover:underline underline-offset-4">
                        {col.title}
                      </p>
                      <p className="mt-0.5 text-xs text-neutral-500">{col.desc}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[90] flex lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile menu">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/45"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-[100dvh] w-[min(340px,86vw)] flex-col bg-white shadow-2xl overscroll-contain"
            >
              <div className="flex h-16 items-center justify-between border-b border-neutral-200 px-5">
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="flex items-center gap-2.5 cursor-pointer"
                >
                  <LogoMark className="h-7 w-7" tone="dark" />
                  <span className="font-display text-[15px] font-bold text-[#111111]">
                    Ready To Scale
                  </span>
                </button>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-sm text-neutral-700 hover:bg-neutral-100 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-6 space-y-6">
                <div className="space-y-1">
                  {[
                    { label: 'Home', to: '/' },
                    { label: 'Shop All Products', to: '/shop' },
                    { label: 'New Arrivals', to: '/shop?filter=new' },
                    { label: 'Best Sellers', to: '/shop?filter=bestsellers' },
                    { label: 'Commerce OS Platform', to: '/platform' },
                    { label: 'About Us', to: '/about' },
                    { label: 'Contact', to: '/contact' },
                  ].map((link) => (
                    <button
                      key={link.label}
                      type="button"
                      onClick={() => navigate(link.to)}
                      className="flex w-full items-center justify-between border-b border-neutral-100 py-3.5 text-left text-[15px] font-semibold text-[#111111] cursor-pointer"
                    >
                      {link.label}
                      <ChevronRight className="h-4 w-4 text-neutral-400" />
                    </button>
                  ))}
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-500">
                    Categories
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {PORTAL_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => navigate(`/shop?category=${encodeURIComponent(cat)}`)}
                        className="rounded-full border border-neutral-200 bg-[#f5f5f7] px-3.5 py-1.5 text-xs font-medium text-neutral-800 cursor-pointer"
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-neutral-200 p-5 space-y-2.5">
                <button
                  type="button"
                  onClick={() => navigate(user ? '/account' : '/login')}
                  className="flex w-full items-center justify-center gap-2 bg-[#111111] px-4 py-3 text-sm font-semibold text-white cursor-pointer"
                >
                  <User className="h-4 w-4" />
                  {user ? `${user.name} · Orders` : 'Sign In / Create Account'}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/wishlist')}
                  className="flex w-full items-center justify-center gap-2 border border-neutral-300 bg-white px-4 py-2.5 text-sm font-medium text-[#111111] cursor-pointer"
                >
                  <Heart className="h-4 w-4" />
                  Wishlist ({wishlist.length})
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
