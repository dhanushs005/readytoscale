import { useState } from 'react';
import {
  Menu,
  X,
  ShoppingCart,
  Search,
  MapPin,
  Sun,
  Moon,
  User,
  LogOut,
  Truck,
} from 'lucide-react';
import { BrandLogo } from './BrandMark';
import { CATEGORIES } from '../data/storeData';

export default function Navbar({
  activeTab,
  onNavigate,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  pincode,
  onPincodeChange,
  cartCount = 0,
  onOpenLogin,
  theme,
  onToggleTheme,
  user,
  onLogout,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pinPopoverOpen, setPinPopoverOpen] = useState(false);
  const [pinInput, setPinInput] = useState(pincode);

  const handleCategoryClick = (category) => {
    onSelectCategory(category);
    onNavigate('products');
    setMobileOpen(false);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (activeTab !== 'products') {
      onNavigate('products');
    }
  };

  const handlePincodeSave = (e) => {
    e.preventDefault();
    if (pinInput.trim()) {
      onPincodeChange(pinInput.trim());
    }
    setPinPopoverOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 shadow-sm">
      {/* Tier 1: Deep Teal-Slate Header Bar */}
      <div className="bg-[#0F292E] dark:bg-[#08171A] text-white">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Hamburger + Brand + Pincode */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden p-2 -ml-1.5 rounded-lg text-slate-200 hover:bg-white/10 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={() => handleCategoryClick('All')}
              className="flex items-center gap-2 rounded-lg py-1 pr-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
            >
              <BrandLogo className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" />
              <div className="text-left leading-tight">
                <span className="block text-sm sm:text-base font-extrabold tracking-tight text-white whitespace-nowrap">
                  Ready to Scale
                </span>
                <span className="hidden sm:block text-[10px] font-semibold uppercase tracking-widest text-emerald-400">
                  Eco Marketplace
                </span>
              </div>
            </button>

            {/* Deliver-to Pincode Picker */}
            <div className="relative hidden xl:block">
              <button
                type="button"
                onClick={() => setPinPopoverOpen((p) => !p)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg hover:bg-white/10 transition-colors text-left"
              >
                <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <div className="leading-tight">
                  <span className="block text-[10px] text-slate-300">Deliver to</span>
                  <span className="block text-xs font-bold text-white whitespace-nowrap">
                    {pincode}
                  </span>
                </div>
              </button>

              {pinPopoverOpen && (
                <form
                  onSubmit={handlePincodeSave}
                  className="absolute left-0 top-full mt-2 w-64 bg-white dark:bg-[#142024] text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl p-3.5 z-50"
                >
                  <label
                    htmlFor="pincode-input"
                    className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Enter delivery city or pincode
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="pincode-input"
                      type="text"
                      value={pinInput}
                      onChange={(e) => setPinInput(e.target.value)}
                      placeholder="Bengaluru 560023"
                      className="flex-1 min-w-0 px-2.5 py-1.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0C1214] focus:outline-none focus:ring-2 focus:ring-[#059669]"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold"
                    >
                      Apply
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Center: Marketplace Search Bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex flex-1 max-w-2xl h-10 rounded-xl overflow-hidden bg-white dark:bg-[#142024] ring-1 ring-white/15 focus-within:ring-2 focus-within:ring-[#F59E0B]"
          >
            <select
              aria-label="Search category"
              value={activeCategory}
              onChange={(e) => handleCategoryClick(e.target.value)}
              className="bg-slate-100 dark:bg-[#1C2C31] text-slate-800 dark:text-slate-200 text-xs font-bold px-3 border-r border-slate-200 dark:border-slate-700 focus:outline-none cursor-pointer"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (activeTab !== 'products') onNavigate('products');
              }}
              placeholder="Search Natural Dish Wash, 1L refills, kitchen bundles..."
              aria-label="Search products"
              className="flex-1 min-w-0 px-3.5 text-sm text-slate-900 dark:text-slate-100 bg-transparent placeholder-slate-400 focus:outline-none"
            />

            <button
              type="submit"
              aria-label="Submit search"
              className="px-4 bg-[#F59E0B] hover:bg-[#D97706] text-slate-950 flex items-center justify-center transition-colors shrink-0"
            >
              <Search className="w-4 h-4 stroke-[2.5]" />
            </button>
          </form>

          {/* Right: Theme, Account, Cart */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 rounded-lg text-slate-200 hover:bg-white/10 transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {user ? (
              <button
                type="button"
                onClick={onLogout}
                aria-label="Sign out"
                title={`Signed in as ${user.email}`}
                className="flex items-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-lg hover:bg-white/10 transition-colors text-left"
              >
                <LogOut className="w-4 h-4 text-emerald-400 shrink-0" />
                <div className="hidden lg:block leading-tight">
                  <span className="block text-[10px] text-slate-300 truncate max-w-[90px]">
                    {user.email.split('@')[0]}
                  </span>
                  <span className="block text-xs font-bold text-white">Sign Out</span>
                </div>
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenLogin}
                aria-label="Sign in"
                className="flex items-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-lg hover:bg-white/10 transition-colors text-left"
              >
                <User className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-slate-200 shrink-0" />
                <div className="hidden lg:block leading-tight">
                  <span className="block text-[10px] text-slate-300">Hello, Sign in</span>
                  <span className="block text-xs font-bold text-white">Account &amp; Orders</span>
                </div>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                onNavigate('cart');
                setMobileOpen(false);
              }}
              aria-label={`Shopping cart${cartCount > 0 ? `, ${cartCount} items` : ''}`}
              className={`relative flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg transition-colors ${
                activeTab === 'cart'
                  ? 'bg-[#F59E0B] text-slate-950'
                  : 'hover:bg-white/10 text-white'
              }`}
            >
              <div className="relative">
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span
                    className={`absolute -top-2 -right-2.5 min-w-[1.15rem] h-[1.15rem] px-1 text-[10px] font-extrabold rounded-full flex items-center justify-center tabular-nums ${
                      activeTab === 'cart'
                        ? 'bg-[#0F292E] text-white'
                        : 'bg-[#F59E0B] text-slate-950'
                    }`}
                  >
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline text-xs font-bold ml-1">Cart</span>
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden px-3 pb-3">
          <form
            onSubmit={handleSearchSubmit}
            className="flex h-10 rounded-xl overflow-hidden bg-white dark:bg-[#142024] ring-1 ring-white/15"
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (activeTab !== 'products') onNavigate('products');
              }}
              placeholder="Search dish wash, refills, bundles..."
              aria-label="Search products"
              className="flex-1 min-w-0 px-3.5 text-sm text-slate-900 dark:text-slate-100 bg-transparent placeholder-slate-400 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Submit search"
              className="px-3.5 bg-[#F59E0B] hover:bg-[#D97706] text-slate-950 flex items-center justify-center shrink-0"
            >
              <Search className="w-4 h-4 stroke-[2.5]" />
            </button>
          </form>
        </div>
      </div>

      {/* Tier 2: Sub-Navigation Strip */}
      <div className="bg-[#183B42] dark:bg-[#0E2429] text-slate-100 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-10 flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
          <nav aria-label="Categories" className="flex items-center gap-1 sm:gap-2">
            {CATEGORIES.map((category) => {
              const isSelected = activeTab === 'products' && activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryClick(category)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap transition-colors ${
                    isSelected
                      ? 'bg-[#059669] text-white'
                      : 'text-slate-200 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {category === 'All' ? 'All Products' : category}
                </button>
              );
            })}

            <span className="h-3.5 w-px bg-white/20 mx-1 shrink-0" aria-hidden="true" />

            <button
              type="button"
              onClick={() => {
                onNavigate('about');
                setMobileOpen(false);
              }}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap transition-colors ${
                activeTab === 'about'
                  ? 'bg-[#059669] text-white'
                  : 'text-slate-200 hover:bg-white/10 hover:text-white'
              }`}
            >
              About &amp; Certifications
            </button>
          </nav>

          <div className="hidden lg:flex items-center gap-1.5 text-xs font-semibold text-emerald-300 whitespace-nowrap shrink-0">
            <Truck className="w-3.5 h-3.5" />
            <span>Free delivery on orders ₹200+</span>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0F292E] dark:bg-[#08171A] text-white px-4 py-3 space-y-1">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => handleCategoryClick(category)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'products' && activeCategory === category
                  ? 'bg-[#059669] text-white'
                  : 'text-slate-200 hover:bg-white/10'
              }`}
            >
              {category === 'All' ? 'All Products' : category}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              onNavigate('about');
              setMobileOpen(false);
            }}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'about'
                ? 'bg-[#059669] text-white'
                : 'text-slate-200 hover:bg-white/10'
            }`}
          >
            About &amp; Certifications
          </button>
          {!user && (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenLogin();
              }}
              className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-amber-300 hover:bg-white/10"
            >
              Sign In / Create Account
            </button>
          )}
        </div>
      )}
    </header>
  );
}
