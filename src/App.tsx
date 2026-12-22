import { Suspense, lazy } from 'react';
import { MotionConfig } from 'framer-motion';
import { Toaster } from 'sonner';
import { StoreProvider, useStore } from './context/StoreContext';
import { AnnouncementBar } from './components/layout/AnnouncementBar';
import { SiteHeader } from './components/layout/SiteHeader';
import { SearchOverlay } from './components/layout/SearchOverlay';
import { MiniCartDrawer } from './components/layout/MiniCartDrawer';
import { QuickViewModal } from './components/layout/QuickViewModal';
import { DemoModal } from './components/layout/DemoModal';
import { SiteFooter } from './components/layout/SiteFooter';
import { PageSkeleton } from './components/layout/PageSkeleton';

// Lazy-loaded pages for clean code splitting & fast first load
const HomePage = lazy(() => import('./pages/HomePage'));
const ShopPage = lazy(() => import('./pages/ShopPage'));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'));
const CartPage = lazy(() => import('./pages/CartPage'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
const WishlistPage = lazy(() => import('./pages/WishlistPage'));
const AccountPage = lazy(() => import('./pages/AccountPage'));
const LoginPage = lazy(() => import('./pages/AuthPages').then((m) => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('./pages/AuthPages').then((m) => ({ default: m.RegisterPage })));
const PlatformPage = lazy(() => import('./pages/PlatformPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));

function AppShell() {
  const { route } = useStore();

  // Dedicated standalone chrome for Admin Console (#/admin)
  if (route.path === '/admin') {
    return (
      <Suspense fallback={<PageSkeleton />}>
        <AdminPage />
      </Suspense>
    );
  }

  let view = <HomePage />;
  switch (route.path) {
    case '/shop':
      view = <ShopPage />;
      break;
    case '/product':
      view = <ProductDetailPage productId={route.productId || 'natural-dish-wash'} />;
      break;
    case '/cart':
      view = <CartPage />;
      break;
    case '/checkout':
      view = <CheckoutPage />;
      break;
    case '/wishlist':
      view = <WishlistPage />;
      break;
    case '/account':
      view = <AccountPage />;
      break;
    case '/login':
      view = <LoginPage />;
      break;
    case '/register':
      view = <RegisterPage />;
      break;
    case '/platform':
      view = <PlatformPage />;
      break;
    case '/about':
      view = <AboutPage />;
      break;
    case '/contact':
      view = <ContactPage />;
      break;
    default:
      view = <HomePage />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#111111]">
      <AnnouncementBar />
      <SiteHeader />
      <main className="flex-1">
        <Suspense fallback={<PageSkeleton />}>{view}</Suspense>
      </main>
      <SiteFooter />

      {/* Global Storefront Overlays */}
      <SearchOverlay />
      <MiniCartDrawer />
      <QuickViewModal />
      <DemoModal />
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <Toaster position="bottom-right" richColors />
        <AppShell />
      </StoreProvider>
    </MotionConfig>
  );
}

export default App;
