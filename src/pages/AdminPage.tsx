import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  ShoppingBag,
  Users,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { LogoMark } from '../components/brand/LogoMark';
import { AdminLogin } from '../components/admin/AdminLogin';
import { AdminOverview } from '../components/admin/AdminOverview';
import { AdminProducts } from '../components/admin/AdminProducts';
import { AdminOrders } from '../components/admin/AdminOrders';
import { AdminCustomers } from '../components/admin/AdminCustomers';
import { AdminContent } from '../components/admin/AdminContent';

type AdminTab = 'overview' | 'products' | 'orders' | 'customers' | 'content';

const NAV_ITEMS: Array<{ id: AdminTab; label: string; icon: typeof LayoutDashboard }> = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'orders', label: 'Orders', icon: ShoppingBag },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'content', label: 'Content & Reviews', icon: FileText },
];

export function AdminPage() {
  const { isAdminAuthenticated, logoutAdmin, navigate, orders, products } = useStore();
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openCreateProduct, setOpenCreateProduct] = useState(false);

  if (!isAdminAuthenticated) {
    return <AdminLogin />;
  }

  const pendingOrders = orders.filter((o) => o.deliveryStatus === 'Order Placed').length;

  const selectTab = (tab: AdminTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white">
      <div>
        {/* Brand */}
        <div className="flex h-16 items-center gap-2.5 border-b border-neutral-200 px-5">
          <LogoMark className="h-7 w-7 shrink-0" tone="dark" />
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-bold leading-none text-[#111111]">
              Ready To Scale
            </p>
            <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-neutral-500">
              Admin Console
            </p>
          </div>
        </div>

        {/* Nav */}
        <nav aria-label="Admin navigation" className="p-3 space-y-1">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => selectTab(id)}
                className={`flex min-h-[42px] w-full items-center justify-between gap-2.5 px-3 text-left text-[13.5px] font-medium transition cursor-pointer ${
                  active
                    ? 'bg-[#111111] text-white'
                    : 'text-neutral-700 hover:bg-[#f5f5f7] hover:text-[#111111]'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{label}</span>
                </span>
                {id === 'orders' && pendingOrders > 0 && (
                  <span
                    className={`px-1.5 py-0.5 font-mono text-[10px] font-bold leading-none ${
                      active ? 'bg-white text-[#111111]' : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {pendingOrders}
                  </span>
                )}
                {id === 'products' && (
                  <span
                    className={`font-mono text-[10.5px] ${
                      active ? 'text-white/75' : 'text-neutral-400'
                    }`}
                  >
                    {products.length}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Actions */}
      <div className="border-t border-neutral-200 p-3 space-y-1.5">
        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="flex min-h-[40px] w-full items-center justify-between px-3 text-xs font-semibold text-neutral-700 hover:bg-[#f5f5f7] hover:text-[#111111] cursor-pointer"
        >
          <span>View Storefront</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={logoutAdmin}
          className="flex min-h-[40px] w-full items-center gap-2 px-3 text-xs font-semibold text-[#b91c1c] hover:bg-[#b91c1c]/5 cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-[100dvh] bg-[#f5f5f7]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block lg:w-64 lg:shrink-0 lg:border-r lg:border-neutral-200 lg:sticky lg:top-0 lg:h-[100dvh]">
        {sidebarContent}
      </aside>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between gap-3 border-b border-neutral-200 bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              aria-label="Open admin menu"
              onClick={() => setMobileMenuOpen(true)}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center text-[#111111] hover:bg-neutral-100 lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold text-[#111111]">
                {NAV_ITEMS.find((n) => n.id === activeTab)?.label}
              </p>
              <p className="hidden sm:block font-mono text-[10px] text-neutral-500">
                admin@readytoscale.in · Live storefront sync active
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1.5 border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-[#047857]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#047857]" />
              Synced
            </span>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex min-h-[36px] items-center gap-1 border border-neutral-300 bg-white px-3 text-xs font-semibold text-[#111111] hover:border-[#111111] cursor-pointer whitespace-nowrap"
            >
              Storefront
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </header>

        {/* Active View Content */}
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-[1280px]">
            {activeTab === 'overview' && (
              <AdminOverview
                onGoTab={selectTab}
                onAddProduct={() => {
                  setActiveTab('products');
                  setOpenCreateProduct(true);
                }}
              />
            )}
            {activeTab === 'products' && (
              <AdminProducts
                externalOpenCreate={openCreateProduct}
                onExternalHandled={() => setOpenCreateProduct(false)}
              />
            )}
            {activeTab === 'orders' && <AdminOrders />}
            {activeTab === 'customers' && <AdminCustomers />}
            {activeTab === 'content' && <AdminContent />}
          </div>
        </main>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-[95] flex lg:hidden" role="dialog" aria-modal="true" aria-label="Admin navigation">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/45"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="relative z-10 flex h-[100dvh] w-[min(290px,84vw)] flex-col bg-white shadow-2xl overscroll-contain"
            >
              <button
                type="button"
                aria-label="Close admin menu"
                onClick={() => setMobileMenuOpen(false)}
                className="absolute top-3.5 right-3 z-10 flex h-9 w-9 items-center justify-center text-neutral-600 hover:bg-neutral-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
              {sidebarContent}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
export default AdminPage;
