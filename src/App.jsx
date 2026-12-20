import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import ProductsPage from './components/ProductsPage';
import AboutPage from './components/AboutPage';
import CartPage from './components/CartPage';
import AuthModal from './components/AuthModal';
import ProductDetailModal from './components/ProductDetailModal';
import Footer from './components/Footer';

const THEME_STORAGE_KEY = 'rts-theme';
const CART_STORAGE_KEY = 'rts-cart';

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === 'dark' || saved === 'light') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getInitialCart() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState('products');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [pincode, setPincode] = useState('Bengaluru 560023');
  const [theme, setTheme] = useState(getInitialTheme);
  const [cart, setCart] = useState(getInitialCart);
  const [wishlist, setWishlist] = useState([]);
  const [detailProduct, setDetailProduct] = useState(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const handleNavigate = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (newItem) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.id === newItem.id && item.weight === newItem.weight
      );
      if (existingIndex === -1) {
        return [...prev, newItem];
      }
      return prev.map((item, idx) =>
        idx === existingIndex
          ? { ...item, quantity: item.quantity + newItem.quantity }
          : item
      );
    });
  };

  const handleBuyNow = (newItem) => {
    handleAddToCart(newItem);
    handleNavigate('cart');
  };

  const handleToggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleUpdateQty = (id, weight, nextQty) => {
    if (nextQty <= 0) {
      handleRemoveItem(id, weight);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.id === id && item.weight === weight ? { ...item, quantity: nextQty } : item
      )
    );
  };

  const handleRemoveItem = (id, weight) => {
    setCart((prev) => prev.filter((item) => !(item.id === id && item.weight === weight)));
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        activeTab={activeTab}
        onNavigate={handleNavigate}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        pincode={pincode}
        onPincodeChange={setPincode}
        cartCount={totalItems}
        onOpenLogin={() => setLoginOpen(true)}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        user={user}
        onLogout={() => setUser(null)}
      />

      <main className="flex-1">
        {activeTab === 'products' && (
          <ProductsPage
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            searchQuery={searchQuery}
            onClearSearch={() => setSearchQuery('')}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onOpenDetail={(prod) => setDetailProduct(prod)}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
          />
        )}
        {activeTab === 'about' && <AboutPage />}
        {activeTab === 'cart' && (
          <CartPage
            items={cart}
            pincode={pincode}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
            onClearCart={() => setCart([])}
            onBrowseProducts={() => handleNavigate('products')}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} onSelectCategory={setActiveCategory} />

      <ProductDetailModal
        product={detailProduct}
        pincode={pincode}
        onClose={() => setDetailProduct(null)}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
      />

      <AuthModal
        isOpen={loginOpen}
        onClose={() => setLoginOpen(false)}
        onLoginSuccess={(account) => setUser(account)}
      />
    </div>
  );
}
